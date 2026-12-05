"use client"
import { useRef } from "react"
import Link from "next/link"
import styled from "@emotion/styled"
import { motion, useScroll } from "framer-motion"
import { breakpoints, layout, radius, duskWash } from "@/styles/theme"

const Page = styled.main`
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  /* same low sun as the hero, so the whole site is lit once from one place */
  background-color: ${({ theme }) => theme.background};
  background-image: ${duskWash};
  padding-block: 3rem 5rem;
`

/* Articles read at a narrower measure than the section grids, so this sets its
   own width instead of reusing the 1200px container. */
const Inner = styled.div`
  width: 100%;
  max-width: 46rem;
  margin-inline: auto;
  padding-inline: ${layout.gutter};

  ${breakpoints.mobile} {
    padding-inline: ${layout.gutterMobile};
  }
`

/* Tracks the article body only, so it reads full when the post ends rather
   than after the keep-reading cards. */
const Progress = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 3px;
  background-color: ${({ theme }) => theme.bronze};
  transform-origin: 0 50%;
`

const BackLink = styled(Link)`
  display: inline-block;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.textSubtle};

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`

const Title = styled.h1`
  font-size: 2.75rem;
  font-weight: 600;
  line-height: 1.15;
  color: ${({ theme }) => theme.foreground};
  text-wrap: balance;
  margin-top: 1.75rem;

  ${breakpoints.mobile} {
    font-size: 2rem;
  }
`

const Meta = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textSubtle};
`

const Dot = styled.span`
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background-color: currentColor;
`

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 1rem;
`

const Tag = styled.span`
  background-color: ${({ theme }) => `${theme.bronze}1a`};
  border: 1px solid ${({ theme }) => `${theme.bronze}59`};
  color: ${({ theme }) => theme.bronze};
  padding: 0.1rem 0.45rem;
  border-radius: ${radius.sm};
  font-size: 0.75rem;
  font-weight: 600;
`

const Rule = styled.hr`
  border: none;
  border-top: 1px solid ${({ theme }) => theme.line};
  margin-block: 2rem;
`

/* Prose styles live on the wrapper: the MDX output is plain HTML, so there is
   no component map to keep in sync. */
const Body = styled.article`
  color: ${({ theme }) => theme.textMuted};
  font-family: var(--font-montserrat), sans-serif;
  font-size: 1.0625rem;
  line-height: 1.8;

  h2,
  h3 {
    color: ${({ theme }) => theme.foreground};
    line-height: 1.3;
    text-wrap: balance;
  }

  h2 {
    font-size: 1.75rem;
    margin-top: 2.5rem;
  }

  h3 {
    font-size: 1.3rem;
    margin-top: 2rem;
  }

  p,
  ul,
  ol,
  pre,
  blockquote {
    margin-top: 1.25rem;
  }

  ul,
  ol {
    padding-left: 1.5rem;
  }

  li {
    margin-top: 0.4rem;
  }

  li::marker {
    color: ${({ theme }) => theme.bronze};
  }

  strong {
    color: ${({ theme }) => theme.foreground};
    font-weight: 600;
  }

  a {
    color: ${({ theme }) => theme.bronze};
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  blockquote {
    border-left: 3px solid ${({ theme }) => theme.bronze};
    padding: 0.25rem 0 0.25rem 1.25rem;
    color: ${({ theme }) => theme.textSubtle};
    font-style: italic;
  }

  blockquote p {
    margin-top: 0;
  }

  code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.875em;
    background-color: ${({ theme }) => theme.surface};
    border: 1px solid ${({ theme }) => theme.line};
    border-radius: 4px;
    padding: 0.1rem 0.3rem;
  }

  pre {
    background-color: ${({ theme }) => theme.surface};
    border: 1px solid ${({ theme }) => theme.line};
    border-radius: ${radius.sm};
    padding: 1rem 1.15rem;
    overflow-x: auto;
  }

  pre code {
    background: none;
    border: none;
    padding: 0;
    font-size: 0.85rem;
    line-height: 1.6;
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: ${radius.sm};
  }

  video {
    display: block;
    width: min(100%, 32rem);
    height: auto;
    margin: 1.5rem auto 0;
    border: 1px solid ${({ theme }) => theme.line};
    border-radius: ${radius.sm};
    background-color: #000;
  }

  ${breakpoints.mobile} {
    font-size: 1rem;

    h2 {
      font-size: 1.5rem;
    }
  }
`

const Footer = styled.nav`
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 1px solid ${({ theme }) => theme.line};
`

const FooterHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
`

const FooterHeading = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${({ theme }) => theme.foreground};
`

const AllPostsLink = styled(Link)`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.bronze};
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`

const NavList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
  margin-top: 1.25rem;
`

const NavLink = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border: 1px solid ${({ theme }) => theme.line};
  border-radius: ${radius.md};
  padding: 1.1rem 1.25rem;
  background-color: ${({ theme }) => theme.surface};
  transition:
    border-color 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    border-color: ${({ theme }) => theme.bronze};
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.bronze};
    outline-offset: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
`

const NavDirection = styled.span`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.bronze};
`

const NavTitle = styled.span`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.chalk};
  text-wrap: balance;
`

const NavMeta = styled(Meta)`
  margin-top: auto;
  padding-top: 0.25rem;
  font-size: 0.7rem;
`

const PostMeta = ({ post }) => (
  <>
    {post.date && (
      <>
        <time dateTime={post.date}>{post.dateLabel}</time>
        <Dot aria-hidden />
      </>
    )}
    <span>{post.readingTimeMinutes} min read</span>
  </>
)

const NavCard = ({ post, direction }) => (
  <NavLink href={`/blog/${post.slug}`}>
    <NavDirection>{direction}</NavDirection>
    <NavTitle>{post.title}</NavTitle>
    <NavMeta>
      <PostMeta post={post} />
    </NavMeta>
  </NavLink>
)

export const BlogPost = ({ post, previous, next, children }) => {
  const bodyRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: bodyRef,
    offset: ["start start", "end end"],
  })

  return (
    <Page id="main-content">
      <Progress aria-hidden style={{ scaleX: scrollYProgress }} />
      <Inner>
        <BackLink href="/blog">&larr; All posts</BackLink>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Title>{post.title}</Title>
          <Meta>
            <PostMeta post={post} />
          </Meta>
          {post.tags.length > 0 && (
            <Tags>
              {post.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </Tags>
          )}
        </motion.div>
        <Rule />
        <Body ref={bodyRef}>{children}</Body>
        {(previous || next) && (
          <Footer aria-labelledby="keep-reading">
            <FooterHeader>
              <FooterHeading id="keep-reading">Keep reading</FooterHeading>
              <AllPostsLink href="/blog">All posts &rarr;</AllPostsLink>
            </FooterHeader>
            <NavList>
              {next && <NavCard post={next} direction="← Newer post" />}
              {previous && <NavCard post={previous} direction="Older post →" />}
            </NavList>
          </Footer>
        )}
      </Inner>
    </Page>
  )
}
