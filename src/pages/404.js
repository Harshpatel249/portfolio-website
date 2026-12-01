import * as React from "react"
import { Helmet } from "react-helmet"

const NotFoundPage = () => (
  <main className="mx-auto flex min-h-screen max-w-page flex-col justify-center px-6 sm:px-12 lg:px-16">
    <Helmet htmlAttributes={{ lang: "en" }}>
      <title>Not found · Harsh Patel</title>
      <meta name="theme-color" content="#131211" />
    </Helmet>
    <p className="mono text-sm text-faint">404</p>
    <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em]">This page doesn’t exist.</h1>
    <p className="mt-4 max-w-[46ch]">The link may be old, or the address mistyped.</p>
    <a href="/" className="text-link mt-8 self-start">Back to the home page</a>
  </main>
)

export default NotFoundPage
