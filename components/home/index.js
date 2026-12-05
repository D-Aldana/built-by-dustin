"use client"
import { useState, useRef, useMemo } from "react"
import styled from "@emotion/styled"
import { AppTheme } from "@/components/theme-provider"
import { prefersReducedMotion } from "@/util/motion"
import {
  Hero,
  About,
  SkillsArsenal,
  Projects,
  Blog,
  Timeline,
  BeyondTheKeyboard,
  ContactMe,
} from "@/components"
import { BasePath } from "@/components/base-path"

const Main = styled.main`
  display: flex;
  flex-direction: column;
  background-color: ${(props) => props.theme.background};
  position: relative;
  padding-bottom: 1rem;
  position: relative;

  p {
    font-family: var(--font-montserrat);
  }
`

export const Home = ({ posts = [], totalPosts = 0 }) => {
  const aboutRef = useRef(null)
  const skillsRef = useRef(null)
  const projectsRef = useRef(null)
  const blogRef = useRef(null)
  const timelineRef = useRef(null)
  const contactRef = useRef(null)
  const [isDarkMode, setIsDarkMode] = useState(false)
  // 1st, 2nd, 3rd and home, matching the base markers in those sections
  const basePathRefs = useMemo(
    () => [aboutRef, skillsRef, timelineRef, contactRef],
    [],
  )

  const scrollTo = (sectionRef) => () => {
    sectionRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    })
  }

  return (
    <AppTheme mode={isDarkMode ? "dark" : "light"}>
      <Main id="main-content">
        {/* <button
          style={{
            position: "fixed",
            top: "1rem",
            right: "1rem",
            zIndex: 1000,
            backgroundColor: currentTheme.bronze,
          }}
          onClick={() => setIsDarkMode(!isDarkMode)}
        >
          Toggle Theme
        </button> */}
        <Hero
          onContinue={scrollTo(aboutRef)}
          onClickProjects={scrollTo(projectsRef)}
          onClickBlog={posts.length > 0 ? scrollTo(blogRef) : null}
          onClickContact={scrollTo(contactRef)}
        />
        <About ref={aboutRef} />
        <SkillsArsenal ref={skillsRef} />
        <Projects ref={projectsRef} />
        <Blog ref={blogRef} posts={posts} totalPosts={totalPosts} />
        <Timeline ref={timelineRef} />
        <BeyondTheKeyboard />
        <ContactMe ref={contactRef} />
        <BasePath sectionRefs={basePathRefs} />
      </Main>
    </AppTheme>
  )
}
