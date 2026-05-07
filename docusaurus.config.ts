
const remarkKroki = require('remark-kroki');


/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Документация проекта',
  tagline: 'Docs as Code',
  url: 'https://mad-hat-ter.github.io',
  baseUrl: '/docs/',
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
  organizationName: 'mad-hat-ter',
  projectName: 'docs', 
  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          remarkPlugins: [
            [
              (remarkKroki.remarkKroki || remarkKroki),
              {
              server: 'https://kroki.io/',
              output: 'inline-svg',
              },
            ]
          ],
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],

    [
      'redocusaurus',
      {
        specs: [
          {
            spec: 'openapi.yaml',
            route: '/api/',
          },
        ],
      },
    ],
  ],

  plugins: ['docusaurus-plugin-drawio'],

  themeConfig: {
    navbar: {
      title: 'Мой Проект',
      items: [
        { type: 'doc', docId: 'intro', position: 'left', label: 'Документация' },
        { to: '/api', label: 'API', position: 'left' },
        { type: 'doc', docId: 'asyncapi', position: 'left', label: 'Async API' },
        { href: 'https://github.com/', label: 'GitHub', position: 'right' },
      ],
    },
    prism: {
      theme: require('prism-react-renderer').themes.github,
      darkTheme: require('prism-react-renderer').themes.dracula,
    },
  },
};

module.exports = config;
