import * as React from "react"
import PropTypes from "prop-types"
import Sidebar from "./sidebar"

const Layout = ({ children }) => (
  <>
    <a
      href="#content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
    >
      Skip to content
    </a>
    <div className="mx-auto min-h-screen max-w-page px-6 sm:px-12 lg:flex lg:justify-between lg:gap-12 lg:px-16">
      <Sidebar />
      <main id="content" className="pt-8 lg:w-[52%] lg:py-24">
        {children}
      </main>
    </div>
  </>
)

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Layout
