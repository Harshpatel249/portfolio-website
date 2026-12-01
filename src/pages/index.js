import * as React from "react"
import { Helmet } from "react-helmet"

import Layout from "../components/layout"
import { About, Experience, Education, Projects, Contact } from "../components/sections"

const IndexPage = () => (
  <Layout>
    <Helmet htmlAttributes={{ lang: "en" }}>
      <title>Harsh Patel · Consulting Engineer</title>
      <meta
        name="description"
        content="Harsh Patel is a full-stack developer and consulting engineer at Psyncopate Technologies. Experience, education and projects."
      />
      <meta name="theme-color" content="#131211" />
      <link rel="preload" href="/fonts/schibsted-grotesk-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    </Helmet>
    <About />
    <Experience />
    <Education />
    <Projects />
    <Contact />
    <footer className="border-t border-line pb-16 pt-8 text-sm text-faint">
      Designed and built by Harsh Patel with Gatsby and Tailwind CSS.
    </footer>
  </Layout>
)

export default IndexPage
