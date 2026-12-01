import * as React from "react"
import { StaticImage } from "gatsby-plugin-image"
import Details from "../assets/details.json"
import { ArrowUpRight, GithubIcon, MailIcon } from "./icons"
import { MAILTO } from "./links"

const Section = ({ id, title, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 pb-24 lg:scroll-mt-24 lg:pb-32">
    <div className="sticky top-0 z-20 -mx-6 mb-6 bg-[rgba(19,18,17,0.84)] px-6 py-4 backdrop-blur-md sm:-mx-12 sm:px-12 lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
      <h2
        id={`${id}-title`}
        className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em]"
      >
        {title}
      </h2>
    </div>
    {children}
  </section>
)

const MONTHS = {
  jan: "Jan", feb: "Feb", mar: "Mar", apr: "Apr", may: "May", jun: "Jun",
  jul: "Jul", aug: "Aug", sep: "Sep", oct: "Oct", nov: "Nov", dec: "Dec",
}

// Accepts "May 2024", "December 2024", "Jan’23", "Present" -> { m, y } or a word.
const parsePoint = raw => {
  const t = raw.trim()
  const match = t.match(/^([A-Za-z]+)[\s’']*(\d{2,4})$/)
  if (!match) return { word: t }
  const y = match[2].length === 2 ? `20${match[2]}` : match[2]
  return { m: MONTHS[match[1].slice(0, 3).toLowerCase()] || match[1], y }
}

// One compact format for every range: "May – Dec 2024", "Jan 2023 – Aug 2024", "Feb 2025 – Present".
export const formatRange = value => {
  const [a, b] = value.split(/\s*[-–]\s*/)
  const start = parsePoint(a)
  if (!b) return start.word || `${start.m} ${start.y}`
  const end = parsePoint(b)
  if (end.word) return `${start.m} ${start.y} – ${end.word}`
  if (start.y === end.y) return `${start.m} – ${end.m} ${end.y}`
  return `${start.m} ${start.y} – ${end.m} ${end.y}`
}

const DateRange = ({ value }) => (
  <p className="mono whitespace-nowrap pt-[0.2rem] text-xs leading-5 text-faint">{formatRange(value)}</p>
)

// Keep the arrow glued to the last word so it never strands on its own line.
const LinkText = ({ text }) => {
  const i = text.lastIndexOf(" ")
  const head = i > -1 ? text.slice(0, i + 1) : ""
  const last = i > -1 ? text.slice(i + 1) : text
  return (
    <>
      {head}
      <span className="whitespace-nowrap">
        {last}
        <span className="row-arrow ml-1.5 inline-block translate-y-[2px]">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </span>
    </>
  )
}

/* ---------- About ---------- */

export const About = () => (
  <Section id="about" title="About">
    <div className="grid gap-8 sm:grid-cols-[1fr_11rem] sm:gap-10">
      <div className="space-y-4">
        <p className="text-ink">{Details.aboutme1}</p>
        <p>{Details.aboutme2}</p>
        <p>
          Fast forward to today, I have completed my Master's degree and have been a
          part of building amazing products: with{" "}
          <a className="text-link" href={Details.link[2]} target="_blank" rel="noreferrer">
            Quicko
          </a>{" "}
          as a full stack developer intern and full stack developer co-op at{" "}
          <a className="text-link" href={Details.link[1]} target="_blank" rel="noreferrer">
            Shift-Redbrick
          </a>
          . Now I’m a Solutions Architect at{" "}
          <a className="text-link" href={Details.link[0]} target="_blank" rel="noreferrer">
            Psyncopate Technologies
          </a>
          .
        </p>
      </div>
      <figure className="order-first w-40 sm:order-none sm:w-full">
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <StaticImage
            src="../assets/me_web_4_crop.jpg"
            alt="Harsh Patel in a navy suit, standing outside a glass-fronted building"
            aspectRatio={4 / 5}
            width={352}
            placeholder="dominantColor"
            formats={["auto", "webp", "avif"]}
            className="grayscale-[15%]"
          />
        </div>
      </figure>
    </div>

    <p className="mt-8">{Details.aboutme4.trim()}</p>
    <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[0.9375rem] text-muted">
      {Details.techs.map(t => (
        <li key={t} className="flex items-center gap-2.5">
          <span className="h-px w-2.5 shrink-0 bg-faint" aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  </Section>
)

/* ---------- Experience ---------- */

export const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="rows -mx-4 sm:-mx-6">
      {Details.workTitles.map((company, i) => {
        const href = Details.link[i]
        // Non-breaking hyphens keep "Co-op" whole.
        const label = `${Details.posts[i]}\u00a0·\u00a0${company}`.replace(/(\w)-(\w)/g, "$1\u2011$2")
        return (
          <li key={company} className="row grid gap-2 px-4 py-6 sm:grid-cols-[9.5rem_1fr] sm:gap-6 sm:px-6">
            <DateRange value={Details.timeline[i]} />
            <div>
              <h3 className="font-semibold leading-snug">
                {href ? (
                  <a href={href} target="_blank" rel="noreferrer" className="row-link row-title">
                    <LinkText text={label} />
                  </a>
                ) : (
                  <span className="row-title">{label}</span>
                )}
              </h3>
              <ul className="mt-3 space-y-1.5 text-[0.9375rem] leading-relaxed">
                {Details.workpointers[i].map(p => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-2.5 shrink-0 bg-faint" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        )
      })}
    </ol>
  </Section>
)

/* ---------- Education ---------- */

const DEGREES = [
  {
    school: "Dalhousie University",
    degree: "Master of Applied Computer Science (MACS)",
    dates: "Jan’23 – Aug’24",
  },
  {
    school: "Ahmedabad University",
    degree: "B.Tech in Information and Communication Technology (CS Major)",
    dates: "Aug’18 – Jun’22",
  },
]

export const Education = () => (
  <Section id="education" title="Education">
    <ol className="divide-y divide-line border-y border-line">
      {DEGREES.map(d => (
        <li key={d.school} className="grid gap-2 py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
          <DateRange value={d.dates} />
          <div>
            <h3 className="font-semibold leading-snug">{d.school}</h3>
            <p className="mt-1 text-[0.9375rem]">{d.degree}</p>
          </div>
        </li>
      ))}
    </ol>
    <p className="mt-6 text-[0.9375rem] text-faint">
      <span className="text-muted">{Details.edoutro.split(":")[0]}:</span>
      {Details.edoutro.split(":").slice(1).join(":")}
    </p>
  </Section>
)

/* ---------- Projects ---------- */

export const Projects = () => (
  <Section id="projects" title="Projects">
    <ul className="rows -mx-4 sm:-mx-6">
      {Details.projects.map(p => {
        const primary = p.deploymentlink || p.github
        return (
          <li key={p.name} className="row px-4 py-6 sm:px-6">
            <h3 className="font-semibold leading-snug">
              <a href={primary} target="_blank" rel="noreferrer" className="row-link row-title">
                <LinkText text={p.name} />
              </a>
            </h3>
            <p className="mt-2 max-w-[60ch] text-[0.9375rem] leading-relaxed">{p.description}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Built with">
              {p.techstack.map(t => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
            <div className="relative z-10 mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-muted transition-colors duration-200 hover:text-ink"
              >
                <GithubIcon className="h-4 w-4" />
                Source
              </a>
              {p.deploymentlink && (
                <a
                  href={p.deploymentlink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted transition-colors duration-200 hover:text-ink"
                >
                  <ArrowUpRight className="h-4 w-4" />
                  Live site
                </a>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  </Section>
)

/* ---------- Contact ---------- */

export const Contact = () => (
  <Section id="contact" title="Contact">
    <p className="max-w-[40ch] text-xl leading-relaxed text-ink sm:text-2xl sm:leading-snug">
      {Details.jobpref}
    </p>
    <a
      href={MAILTO}
      className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-[background-color,transform] duration-200 hover:bg-[#f6c87d] active:translate-y-px"
    >
      <MailIcon />
      Email Harsh
    </a>
  </Section>
)
