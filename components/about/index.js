import { forwardRef, useRef, useEffect } from "react"
import Image from "next/image"
import styled from "@emotion/styled"
import { useTheme } from "@emotion/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { breakpoints, container, radius, elevation } from "@/styles/theme"
import { Base } from "@/components/base"
import { SectionHeading } from "@/components/section-heading"
import { SpotlightCard } from "@/components/spotlight-card"
import { ImageFolder } from "@/components/image-folder"
import { MyStory as myStoryContent } from "@/util/consts"
import { prefersReducedMotion } from "@/util/motion"

gsap.registerPlugin(ScrollTrigger)

const WaveBackground = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  opacity: 0.12;

  background-image:
    url("/images/wave.svg"), url("/images/wave.svg"), url("/images/wave.svg"),
    url("/images/wave.svg");

  background-repeat: repeat-x, repeat-x, repeat-x, repeat-x;

  background-size:
    300px auto,
    350px auto,
    300px auto,
    350px auto;

  background-position:
    0% 5%,
    0% 30%,
    0% 55%,
    0% 75%;
`

const Container = styled.div`
  ${container};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 1rem;
  position: relative;
  overflow: hidden;
`

const Header = styled(SectionHeading)`
  margin-top: 2rem;
  margin-bottom: 1rem;
`

const smallPhone = "@media (max-width: 640px)"

const ContentGrid = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: 5fr 7fr;
  grid-template-areas:
    "photo myStory"
    "stats stats"
    "funFacts funFacts";
  gap: 1.5rem 2rem;
  padding: 2rem 0;
  color: ${({ theme }) => theme.primaryText};

  ${breakpoints.mobile} {
    grid-template-columns: 1fr;
    grid-template-areas:
      "photo"
      "myStory"
      "stats"
      "funFacts";
    padding: 0.25rem 0;
  }
`

const ImageContainer = styled.div`
  grid-area: photo;
  width: 100%;
  min-height: 520px;
  position: relative;
  border-radius: ${radius.lg};
  padding: 5px;
  background-color: ${({ theme }) => theme.surfaceRaised};
  border: 1px solid ${({ theme }) => theme.lineStrong};
  box-shadow: ${elevation.mid};
  z-index: 1;

  ${breakpoints.mobile} {
    min-height: 440px;
  }
`

const AccentRule = styled.div`
  width: 2.25rem;
  height: 2px;
  border-radius: ${radius.pill};
  background-color: ${({ theme }) => theme.bronze};
`

const CardTitle = styled.h3`
  font-size: ${(props) => (props.small ? "1.25rem" : "1.4rem")};
  font-weight: 600;
`

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
`

const MyStory = styled(SpotlightCard)`
  grid-area: myStory;
  border-radius: ${radius.lg};
  border: 1px solid ${({ theme }) => theme.line};
  background-color: ${({ theme }) => theme.surface};
  padding: 2rem;
`

const StoryText = styled.div`
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.75;
  color: ${({ theme }) => theme.primaryText};
`

const StatsContainer = styled(SpotlightCard)`
  grid-area: stats;
  background-color: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.line};
  border-radius: ${radius.lg};
  padding: 1.5rem 2rem 2rem;

  ${smallPhone} {
    padding: 1.25rem;
  }
  color: ${({ theme }) => theme.chalk};
`

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;

  ${breakpoints.mobile} {
    grid-template-columns: repeat(2, 1fr);
  }
`

const Stat = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.surfaceRaised};
  padding: 1rem 0.75rem;
  border-radius: ${radius.md};
  border: 1px solid ${({ theme }) => theme.line};
`

const StatNumber = styled.p`
  font-family: var(--font-bebas), sans-serif;
  font-size: 2.25rem;
  line-height: 1.1;
  letter-spacing: 0.03em;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.bronze};
`

const StatDesc = styled.p`
  font-size: 0.9375rem;
  text-align: center;
  color: ${({ theme }) => theme.textMuted};
`

const FunFacts = styled(SpotlightCard)`
  grid-area: funFacts;
  border-radius: ${radius.lg};
  border: 1px solid ${({ theme }) => theme.line};
  background-color: ${({ theme }) => theme.surface};
  padding: 1.5rem 2rem 2rem;

  ${smallPhone} {
    padding: 1.25rem;
  }
`

const FactsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;

  ${breakpoints.mobile} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${smallPhone} {
    grid-template-columns: 1fr;
  }
`

const FactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  border-radius: ${radius.md};
  border: 1px solid ${({ theme }) => theme.line};
  background-color: ${({ theme }) => theme.surfaceRaised};
  padding: 0.875rem 1rem;
`

const FactIcon = styled.span`
  flex-shrink: 0;
  font-size: 1.375rem;
  line-height: 1;
`

const FactText = styled.p`
  font-size: 0.9375rem;
  line-height: 1.5;
  color: ${({ theme }) => theme.textMuted};
`

const FolderContainer = styled(ImageFolder)`
  position: absolute;
  bottom: -1rem;
  right: -1rem;
  z-index: 2;

  ${breakpoints.mobile} {
    right: 1.5rem;
  }
`

const funFacts = [
  { icon: "⚾", text: "Have 7 career home runs" },
  { icon: "✈️", text: "Visited 10 countries" },
  { icon: "🎥", text: "Have a YouTube video with over 1.8 million views" },
  {
    icon: "🌎",
    text: "Know every country, its flag, and where it is on the map",
  },
  { icon: "🪂", text: "Skydived at 13,000 feet in Bologna, Italy" },
  {
    icon: "🎷",
    text: "Played saxophone at a famous jazz club in Havana, Cuba",
  },
]

export const About = forwardRef((props, ref) => {
  const theme = useTheme()

  const baseRef = useRef(null)
  const headerRef = useRef(null)
  const photoRef = useRef(null)
  const statsRef = useRef(null)
  const storyRef = useRef(null)
  const factsRef = useRef(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (prefersReducedMotion()) return
    const mm = gsap.matchMedia()

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobile: "(max-width: 1024px)",
      },
      (context) => {
        const { isDesktop, isMobile } = context.conditions

        if (baseRef.current) {
          gsap.from(baseRef.current, {
            x: isDesktop ? 50 : 20,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: baseRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          })
        }

        if (headerRef.current) {
          gsap.from(headerRef.current, {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          })
        }

        if (photoRef.current) {
          gsap.from(photoRef.current, {
            x: isDesktop ? -100 : 0,
            y: isDesktop ? 0 : 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: photoRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          })
        }

        if (storyRef.current) {
          gsap.from(storyRef.current, {
            x: isDesktop ? 100 : 0,
            y: isDesktop ? 0 : 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: storyRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          })
        }

        // Full-width cards rise in, then their tiles cascade
        ;[statsRef.current, factsRef.current].forEach((card) => {
          if (!card) return
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          })
          tl.from(card, {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          }).from(
            card.querySelectorAll("[data-stagger]"),
            {
              y: 12,
              opacity: 0,
              duration: 0.4,
              ease: "power2.out",
              stagger: 0.05,
            },
            "-=0.35",
          )
        })
      },
    )

    return () => mm.revert() // cleanup
  }, [])

  return (
    <Container ref={ref}>
      <WaveBackground />
      <Base title="1ST" ref={baseRef} />
      <Header
        ref={headerRef}
        title="About Me"
        subtitle="Beyond the code: who I am when I'm not building applications"
      />
      <ContentGrid>
        <ImageContainer ref={photoRef}>
          <Image
            src="/images/hiking.jpg"
            alt="Dustin outdoors with a hiking pack, forested hills behind him"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            style={{
              objectFit: "cover",
              objectPosition: "top",
              padding: "5px",
              borderRadius: radius.md,
            }}
          />
          <FolderContainer
            color={theme.bronze}
            size={1}
            items={[
              {
                src: "/images/europe.jpg",
                alt: "Dustin standing in a busy outdoor market street in Italy",
              },
              {
                src: "/images/potato.jpg",
                alt: "Dustin holding a potato up in front of a turquoise lake and mountain peaks",
              },
              {
                src: "/images/baseball.jpg",
                alt: "Dustin throwing a baseball from the infield in a white uniform",
              },
              {
                src: "/images/lake-hike.jpg",
                alt: "Dustin on a hiking trail above a bright blue alpine lake",
              },
              {
                src: "/images/kickboxing.jpg",
                alt: "Dustin throwing a high kick at a training partner in a gym",
              },
              {
                src: "/images/beach-shadowboxing.png",
                alt: "Dustin shadowboxing on a beach at sunset",
              },
            ]}
            title="dustin.zip"
          />
        </ImageContainer>
        <MyStory ref={storyRef}>
          <CardHeader>
            <AccentRule />
            <CardTitle>My Story</CardTitle>
          </CardHeader>
          <StoryText>{myStoryContent.content}</StoryText>
        </MyStory>

        <StatsContainer ref={statsRef}>
          <CardHeader>
            <AccentRule />
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <StatsGrid>
            <Stat data-stagger>
              <StatNumber>6+</StatNumber>
              <StatDesc>Clients shipped for 🤝</StatDesc>
            </Stat>
            <Stat data-stagger>
              <StatNumber>13K+</StatNumber>
              <StatDesc>Users on apps I&apos;ve built 📱</StatDesc>
            </Stat>
            <Stat data-stagger>
              <StatNumber>1</StatNumber>
              <StatDesc>Research paper published 📄</StatDesc>
            </Stat>
            <Stat data-stagger>
              <StatNumber>32</StatNumber>
              <StatDesc>Estimated open tabs 🧠</StatDesc>
            </Stat>
          </StatsGrid>
        </StatsContainer>
        <FunFacts ref={factsRef}>
          <CardHeader>
            <AccentRule />
            <CardTitle small>Fun Facts</CardTitle>
          </CardHeader>
          <FactsGrid>
            {funFacts.map(({ icon, text }) => (
              <FactItem key={text} data-stagger>
                <FactIcon aria-hidden="true">{icon}</FactIcon>
                <FactText>{text}</FactText>
              </FactItem>
            ))}
          </FactsGrid>
        </FunFacts>
      </ContentGrid>
    </Container>
  )
})

About.displayName = "About"
