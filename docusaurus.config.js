// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Smart IAM',
  tagline: 'Secure Identity. Seamless Access',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://anoselvaraj.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/docuoutput/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'IAM', // Usually your GitHub org/user name.
  projectName: 'docuoutput', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://anoselvaraj.github.io/docuoutput',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://anoselvaraj.github.io/docuoutput',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'IAM Knowledge Center',
        logo: {
          alt: 'Smart IAM Logo',
          src: 'img/docu logo.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'IAM Documentation',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Compliance',
            items: [
              {
                label: 'GDPR',
                href: 'https://www.ssh.com/academy/compliance/eu-gdpr',
              },
            ],
          },
          {
            title: 'IAM Community',
            items: [
              {
                label: 'Importance of IAM',
                href: 'https://www.devoteam.com/expert-view/iam-identity-and-access-management/',
              },
              {
                label: 'Privileged Identity Management',
                href: 'https://www.ssh.com/academy/iam/what-is-pim',
              },
              {
                label: 'Multi-factor Authentication',
                href: 'https://www.ssh.com/academy/iam/multi-factor-authentication',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Zero Trust Architecture',
                href: 'https://www.ssh.com/academy/iam/zero-trust-architecture',
              },
              {
                label: 'IAM vs PAM',
                href: 'https://www.ssh.com/academy/pam/identity-access-management-vs-privileged-access-management',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} My Project, Inc. Smart IAM.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
