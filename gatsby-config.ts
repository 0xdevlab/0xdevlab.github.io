import type { GatsbyConfig } from 'gatsby';

const config: GatsbyConfig = {
  siteMetadata: {
    title: 'simplydevlab',
    description:
      'simplydevlab is the personal portfolio of Dann Russell Molina, a senior software engineer: Notido (formerly SimplyDone), startups in stealth, and experiments in AI, robotics and cybersecurity.',
    siteUrl: 'https://simplydevlab.github.io',
  },
  // Served from the root of simplydevlab.github.io, so no pathPrefix.
  graphqlTypegen: false,
  // Matches tsconfig's react-jsx, so pages don't need to import React.
  jsxRuntime: 'automatic',
  // Writes /sitemap-index.xml from siteMetadata.siteUrl; 404 pages are left out by default.
  plugins: ['gatsby-plugin-sitemap'],
};

export default config;
