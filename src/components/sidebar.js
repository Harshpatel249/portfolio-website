import * as React from "react"
import Details from "../assets/details.json"
import { ArrowUpRight, FileIcon } from "./icons"
import { RESUME_URL, SOCIALS, SECTIONS } from "./links"

const useActiveSection = ids => {
  const [active, setActive] = React.useState(ids[0])

  React.useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter(Boolean)
    if (!els.length || typeof IntersectionObserver === "undefined") return undefined
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-35% 0px -60% 0px" }
    )
    els.forEach(el => observer.observe(el))

    // The last section is short: mark it active when the page bottoms out.
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) setActive(ids[ids.length - 1])
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [ids])

  return active
}

const ids = SECTIONS.map(s => s.id)

const Sidebar = () => {
  const active = useActiveSection(ids)
  const name = Details.name.replace(/\.$/, "")

  return (
    <header className="pt-16 pb-4 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1
          className="rise text-[2.75rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[3.5rem]"
          style={{ "--i": 0 }}
        >
          {name}
          <span className="text-accent">.</span>
        </h1>
        <p
          className="rise mt-4 text-lg font-medium tracking-[-0.01em] text-ink sm:text-xl"
          style={{ "--i": 1 }}
        >
          {Details.posts[0]} at{" "}
          <a
            className="text-link"
            href={Details.link[0]}
            target="_blank"
            rel="noreferrer"
          >
            {Details.workTitles[0]}
          </a>
        </p>
        <p className="rise mt-4 max-w-[22rem] text-muted" style={{ "--i": 2 }}>
          {Details.aboutp1.split(". ")[0].replace(/\.$/, "")}.
        </p>

        <nav aria-label="Sections" className="mt-16 hidden lg:block">
          <ul className="space-y-1">
            {SECTIONS.map((s, i) => (
              <li key={s.id} className="rise" style={{ "--i": 3 + i }}>
                <a
                  href={`#${s.id}`}
                  className="nav-item group flex items-center gap-4 py-2.5"
                  aria-current={active === s.id ? "true" : undefined}
                >
                  <span className="nav-line" aria-hidden="true" />
                  <span className="nav-label text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-faint">
                    {s.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-6 lg:mt-0" style={{ "--i": 8 }}>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[rgba(242,183,91,0.55)] px-5 py-2.5 text-sm font-semibold text-accent transition-colors duration-200 hover:bg-accent hover:text-accent-ink"
        >
          <FileIcon />
          Resume
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <ul className="flex items-center gap-1" aria-label="Elsewhere">
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                title={label}
                className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-surface hover:text-ink"
              >
                <Icon className="h-[1.125rem] w-[1.125rem]" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Sidebar
