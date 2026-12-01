module.exports = {
  siteMetadata: {
    title: `Harsh Patel`,
    description: `Harsh Patel: full-stack developer and consulting engineer.`,
    author: `Harsh Patel`,
    siteUrl: `https://gatsbystarterdefaultsource.gatsbyjs.io/`,
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-image`,
    'gatsby-plugin-postcss',
    {
      resolve: "gatsby-plugin-google-tagmanager",
      options: {
        id: "G-NMZY0JF5MZ",
  
        // Include GTM in development.
        //
        // Defaults to false meaning GTM will only be loaded in production.
        includeInDevelopment: false,
  
        // datalayer to be set before GTM is loaded
        // should be an object or a function that is executed in the browser
        //
        
  
        // Name of the event that is triggered
        // on every Gatsby route change.
        //
       
        // Defaults to false
        enableWebVitalsTracking: true,
        
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Harsh Patel`,
        short_name: `Harsh Patel`,
        start_url: `/`,
        background_color: `#131211`,
        // This will impact how browsers show your PWA/website
        // https://css-tricks.com/meta-theme-color-and-trickery/
        theme_color: `#131211`,
        display: `minimal-ui`,
        icon: `src/images/me_web_2.png`, // This path is relative to the root of the site.
      },
    },
    // this (optional) plugin enables Progressive Web App + Offline functionality
    // To learn more, visit: https://gatsby.dev/offline
    // `gatsby-plugin-offline`,
  ],
}
