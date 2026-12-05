import { forwardRef, useRef, useState, useEffect, useId } from "react"
import Image from "next/image"
import Link from "next/link"
import styled from "@emotion/styled"
import { gsap } from "gsap"
import { radius, elevation } from "@/styles/theme"
import { prefersReducedMotion } from "@/util/motion"

const CARD_HEIGHT = "460px"
const THUMB_HEIGHT = "160px"

const FlipCard = styled.div`
  perspective: 1400px;
  width: 100%;
  height: ${CARD_HEIGHT};

  &:hover [data-face],
  &:focus-within [data-face] {
    border-color: ${({ theme }) => theme.bronze};
    box-shadow: ${elevation.mid};
  }
`

const FlipInner = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
`

const CardFace = styled.div`
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border: 1px solid ${({ theme }) => theme.line};
  border-radius: ${radius.md};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition:
    border-color 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.25s cubic-bezier(0.22, 1, 0.36, 1);
`

const CardFront = styled(CardFace)`
  background-color: ${({ theme }) => theme.surface};
`

/* The back used to flip from dark forest to a full bleed of bronze, which read
   as a flash. It is now one step up the same surface ladder, and the stat line
   below does the work of telling you the card turned over. */
const CardBack = styled(CardFace)`
  background-color: ${({ theme }) => theme.surfaceRaised};
  color: ${({ theme }) => theme.chalk};
  transform: rotateY(180deg);
  padding: 1.25rem;
  gap: 0.5rem;
`

/* The thumbnail is its own band now: no text sits on it, so the artwork no
   longer needs a scrim dimming it to two thirds. */
const Thumb = styled.div`
  position: relative;
  height: ${THUMB_HEIGHT};
  flex: none;
  background-color: ${({ theme, bg }) => bg || theme.surfaceRaised};
  border-bottom: 1px solid ${({ theme }) => theme.line};

  img,
  video {
    object-fit: ${({ fit }) => fit};
    object-position: center;
  }

  video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
`

// next/image fill pins itself to the nearest positioned box, so inset art sits in its own frame
const ThumbFrame = styled.div`
  position: absolute;
  inset: ${({ inset }) => inset};
`

const isVideo = (src) => /\.(mp4|webm)$/i.test(src)

/* The static image renders on the server and stays for reduced-motion users;
   the animation only swaps in after mount, so it never blocks first paint. */
const Banner = ({ title, imgSrc, animatedSrc }) => {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (animatedSrc && !prefersReducedMotion()) setAnimate(true)
  }, [animatedSrc])

  const alt = `${title} project artwork`
  const sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"

  if (animate && isVideo(animatedSrc)) {
    return (
      <video
        src={animatedSrc}
        poster={imgSrc || undefined}
        autoPlay
        muted
        loop
        playsInline
        aria-label={alt}
      />
    )
  }

  const src = animate ? animatedSrc : imgSrc
  if (!src) return null

  // Next's optimizer would flatten a GIF to its first frame
  return (
    <Image
      src={src}
      fill
      sizes={sizes}
      unoptimized={/\.gif$/i.test(src)}
      alt={alt}
    />
  )
}

const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  padding: 1.15rem 1.15rem 1rem;
  gap: 0.6rem;
`

const Title = styled.h3`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.2;
  color: ${({ theme }) => theme.chalk};
  text-wrap: balance;
`

const DescriptionText = styled.p`
  font-size: 0.95rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.textMuted};
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
`

const SkillsList = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  margin-top: auto;
  /* three pills plus a count fit one row at every card width, so reserving a
     single row keeps the actions on the same baseline across all cards. */
  min-height: 1.45rem;
`

const SkillPill = styled.span`
  background-color: ${({ theme }) => `${theme.bronze}1a`};
  border: 1px solid ${({ theme }) => `${theme.bronze}59`};
  color: ${({ theme }) => theme.bronze};
  padding: 0.1rem 0.45rem;
  border-radius: ${radius.sm};
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
`

/* Same metrics as a pill, but dashed and unfilled: clearly "more of these",
   not another technology. */
const SkillCount = styled(SkillPill)`
  background-color: transparent;
  border-style: dashed;
  color: ${({ theme }) => theme.textSubtle};
  border-color: ${({ theme }) => theme.lineStrong};
`

const Actions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.15rem;
  /* store badges are taller than a text link; reserving the taller height keeps
     the pill row on the same baseline whichever variant a card uses. */
  min-height: 2.375rem;
`

const PrimaryLink = styled(Link)`
  font-size: 0.9rem;
  font-weight: 600;
  color: ${({ theme }) => theme.bronze};
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    text-decoration-thickness: 2px;
  }
`

const ComingSoon = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: ${({ theme }) => theme.textSubtle};
`

const DetailsButton = styled.button`
  flex: none;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  padding: 0.25rem 0.7rem;
  border-radius: ${radius.pill};
  cursor: pointer;
  background: transparent;
  border: 1px solid ${({ theme }) => theme.lineStrong};
  color: ${({ theme }) => theme.textSubtle};
  transition:
    background-color 0.2s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.2s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.2s cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    border-color: ${({ theme }) => theme.bronze};
    color: ${({ theme }) => theme.bronze};
  }
`

const StatsContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 0.75rem;
`

const Stat = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  background-color: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.line};
  border-radius: ${radius.sm};
  padding: 0.6rem 0.5rem;
`

const StatNumber = styled.span`
  font-family: var(--font-bebas), sans-serif;
  font-size: 1.6rem;
  letter-spacing: 0.03em;
  line-height: 1.1;
  color: ${({ theme }) => theme.bronze};
  font-variant-numeric: tabular-nums;
`

const StatLabel = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.textSubtle};
  margin-top: 0.15rem;
  text-align: center;
  line-height: 1.3;
`

const TechText = styled.p`
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textSubtle};
`

const BackSkills = styled(SkillsList)`
  margin-top: 0;
  align-content: flex-start;
  overflow: hidden;
`

const StoreBadges = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
`

const StoreBadge = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1);
  color: ${({ theme }) => theme.chalk};
  opacity: 0.9;

  &:hover {
    transform: translateY(-2px);
    opacity: 1;
  }

  svg {
    width: 2.25rem;
    height: 2.25rem;
    display: block;
  }
`

/* Inline so the glyphs take the theme's ink instead of a baked-in fill. */
const AppStoreGlyph = () => (
  <svg viewBox="0 0 44 44" aria-hidden="true">
    <g transform="translate(13.2 10) scale(0.0215)" fill="currentColor">
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.2z" />
    </g>
  </svg>
)

const GooglePlayGlyph = () => (
  <svg viewBox="0 0 44 44" aria-hidden="true">
    <path
      d="M17 11.5 L34 22 L17 32.5 Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
)

export const ProjectCard = forwardRef(
  (
    {
      title,
      description,
      link = null,
      linkText = "Learn more",
      appStoreUrl = null,
      playStoreUrl = null,
      imgSrc = null,
      animatedSrc = null,
      imgFit = "contain",
      thumbBg = null,
      thumbInset = 0,
      skills = [],
      stats = [],
    },
    ref,
  ) => {
    const innerRef = useRef(null)
    const [flipped, setFlipped] = useState(false)
    const backId = useId()

    useEffect(() => {
      const el = innerRef.current
      if (!el) return

      gsap.killTweensOf(el)

      if (prefersReducedMotion()) {
        gsap.set(el, { rotationY: flipped ? 180 : 0 })
        return
      }

      // slight overshoot, then settle
      const target = flipped ? 180 : 0
      const overshoot = flipped ? 195 : -15
      gsap
        .timeline()
        .to(el, { rotationY: overshoot, duration: 0.4, ease: "power2.out" })
        .to(el, { rotationY: target, duration: 0.45, ease: "power2.inOut" })
    }, [flipped])

    const renderLink = () => {
      if (appStoreUrl || playStoreUrl) {
        return (
          <StoreBadges>
            {appStoreUrl && (
              <StoreBadge
                href={appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} on the App Store`}
              >
                <AppStoreGlyph />
              </StoreBadge>
            )}
            {playStoreUrl && (
              <StoreBadge
                href={playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} on Google Play`}
              >
                <GooglePlayGlyph />
              </StoreBadge>
            )}
          </StoreBadges>
        )
      }
      if (link) {
        const external = /^https?:/.test(link)
        return (
          <PrimaryLink
            href={link}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={`${linkText}: ${title}`}
          >
            {linkText} &rarr;
          </PrimaryLink>
        )
      }
      return <ComingSoon>Coming soon</ComingSoon>
    }

    const toggle = () => setFlipped((f) => !f)

    const detailsButton = (back) => (
      <DetailsButton
        type="button"
        onClick={toggle}
        aria-expanded={flipped}
        aria-controls={backId}
        aria-label={`${flipped ? "Hide" : "Show"} details for ${title}`}
      >
        {back ? "Back" : "Details"}
      </DetailsButton>
    )

    const shown = skills.slice(0, 3)
    const remaining = skills.length - shown.length

    return (
      <FlipCard ref={ref}>
        <FlipInner ref={innerRef}>
          {/* whichever face is turned away is removed from the tab order, so
              keyboard users never land on a link they cannot see. */}
          <CardFront
            data-face
            inert={flipped ? true : undefined}
            aria-hidden={flipped}
          >
            <Thumb fit={imgFit} bg={thumbBg}>
              <ThumbFrame inset={thumbInset}>
                <Banner
                  title={title}
                  imgSrc={imgSrc}
                  animatedSrc={animatedSrc}
                />
              </ThumbFrame>
            </Thumb>
            <Body>
              <Title>{title}</Title>
              <DescriptionText>{description}</DescriptionText>
              <SkillsList>
                {shown.map((skill) => (
                  <SkillPill key={skill}>{skill}</SkillPill>
                ))}
                {remaining > 0 && (
                  <SkillCount
                    aria-label={`${remaining} more technologies, shown on the back`}
                  >
                    +{remaining}
                  </SkillCount>
                )}
              </SkillsList>
              <Actions>
                {renderLink()}
                {detailsButton(false)}
              </Actions>
            </Body>
          </CardFront>

          <CardBack
            data-face
            id={backId}
            inert={flipped ? undefined : true}
            aria-hidden={!flipped}
          >
            <Title>{title}</Title>
            {stats.length > 0 && (
              <StatsContainer>
                {stats.map((stat) => (
                  <Stat key={stat.label}>
                    <StatNumber>{stat.num}</StatNumber>
                    <StatLabel>{stat.label}</StatLabel>
                  </Stat>
                ))}
              </StatsContainer>
            )}
            <TechText>Built with</TechText>
            <BackSkills>
              {skills.map((skill) => (
                <SkillPill key={skill}>{skill}</SkillPill>
              ))}
            </BackSkills>
            <Actions style={{ marginTop: "auto" }}>
              {renderLink()}
              {detailsButton(true)}
            </Actions>
          </CardBack>
        </FlipInner>
      </FlipCard>
    )
  },
)

ProjectCard.displayName = "ProjectCard"
