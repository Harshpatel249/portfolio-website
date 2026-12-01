import * as React from "react"
import "./src/styles/global.css"

// Automated captures (navigator.webdriver) get the settled page, not the load-in.
export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <script
      key="entrance-guard"
      dangerouslySetInnerHTML={{
        __html: "try{if(navigator.webdriver)document.documentElement.classList.add('no-entrance')}catch(e){}",
      }}
    />,
  ])
}
