"use client"
import { useEffect, useRef } from "react"
import styled from "@emotion/styled"
import { useTheme } from "@emotion/react"
import { gsap } from "gsap"
import { breakpoints, radius, elevation } from "@/styles/theme"
import { prefersReducedMotion } from "@/util/motion"

// home, 1st, 2nd, 3rd, home: the infield seen from behind the plate
const POINTS = [
  [50, 82],
  [82, 50],
  [50, 18],
  [18, 50],
  [50, 82],
]

const diamond = ([x, y], r = 8) =>
  `${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`

const Wrapper = styled.div`
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: 50;
  width: 5.5rem;
  height: 5.5rem;
  padding: 0.35rem;
  border-radius: ${radius.md};
  border: 1px solid ${({ theme }) => theme.lineStrong};
  background-color: ${({ theme }) => theme.background};
  box-shadow: ${elevation.mid};
  pointer-events: none;
  opacity: 0;
  transform: translateY(8px);
  transition:
    opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  &[data-visible="true"] {
    opacity: 1;
    transform: none;
  }

  ${breakpoints.mobile} {
    right: 1rem;
    bottom: 1rem;
    width: 4.25rem;
    height: 4.25rem;
  }
`

/* Scroll is a trip around the bases: the runner leaves home with the hero and
   reaches each base as its section arrives mid-screen. */
export const BasePath = ({ sectionRefs }) => {
  const theme = useTheme()
  const wrapperRef = useRef(null)
  const runnerRef = useRef(null)
  const trailRef = useRef(null)
  const baseRefs = useRef([])

  useEffect(() => {
    const passed = [false, false, false, false]
    let frame = 0

    const setPassed = (i, on) => {
      if (passed[i] === on) return
      passed[i] = on
      const el = baseRefs.current[i]
      if (i === 3) {
        el.setAttribute("stroke", on ? theme.bronze : theme.chalk)
      } else {
        el.setAttribute("fill", on ? theme.chalk : theme.surfaceRaised)
      }

      if (on && !prefersReducedMotion()) {
        gsap.fromTo(
          el,
          { scale: 1 },
          {
            scale: 1.35,
            duration: 0.13,
            ease: "power2.out",
            yoyo: true,
            repeat: 1,
            transformOrigin: "50% 50%",
          },
        )
      }
    }

    const update = () => {
      frame = 0
      const sections = sectionRefs.map((r) => r.current)
      if (sections.some((s) => !s)) return

      const y = window.scrollY
      const mid = window.innerHeight / 2
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      // the last section can't always reach mid-screen, so cap at the page end
      const stops = [
        0,
        ...sections.map((s) =>
          Math.min(s.getBoundingClientRect().top + y - mid, maxScroll - 1),
        ),
      ]

      let t = 0
      for (let i = 0; i < 4; i++) {
        const [a, b] = [stops[i], stops[i + 1]]
        if (y >= b) {
          t = i + 1
          continue
        }
        t = i + (b > a ? Math.max(0, (y - a) / (b - a)) : 0)
        break
      }

      const seg = Math.min(Math.floor(t), 3)
      const f = t - seg
      const [ax, ay] = POINTS[seg]
      const [bx, by] = POINTS[seg + 1]
      const x = ax + (bx - ax) * f
      const ry = ay + (by - ay) * f

      runnerRef.current.setAttribute("cx", x)
      runnerRef.current.setAttribute("cy", ry)
      trailRef.current.setAttribute(
        "points",
        [...POINTS.slice(0, seg + 1), [x, ry]]
          .map((p) => p.join(","))
          .join(" "),
      )
      for (let i = 0; i < 4; i++) setPassed(i, t >= i + 1)

      wrapperRef.current.dataset.visible = String(y > window.innerHeight * 0.35)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [sectionRefs, theme])

  return (
    <Wrapper ref={wrapperRef} aria-hidden data-visible="false">
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        <polygon
          points={POINTS.slice(0, 4).join(" ")}
          fill="none"
          stroke={theme.lineStrong}
          strokeWidth={2}
          strokeDasharray="4 4"
        />
        <polyline
          ref={trailRef}
          fill="none"
          stroke={theme.bronze}
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {POINTS.slice(1, 4).map((p, i) => (
          <polygon
            key={i}
            ref={(el) => (baseRefs.current[i] = el)}
            points={diamond(p)}
            fill={theme.surfaceRaised}
            stroke={theme.lineStrong}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        ))}
        <polygon
          ref={(el) => (baseRefs.current[3] = el)}
          points="42,76 58,76 58,83 50,90 42,83"
          fill={theme.cream}
          stroke={theme.chalk}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <circle ref={runnerRef} r={5.5} fill={theme.bronze} cx={50} cy={82} />
      </svg>
    </Wrapper>
  )
}
