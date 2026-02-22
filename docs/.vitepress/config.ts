import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'PrivChain Docs',
  description: 'Developer documentation for the PrivChain privacy protocol',
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#00ff88' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'PrivChain Documentation' }],
    ['meta', { property: 'og:description', content: 'x402-compatible privacy infrastructure for agent payments' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'PrivChain',
    nav: [
      { text: 'Start', link: '/intro' },
      { text: 'Protocol', link: '/concepts/x402-compatibility' },
      { text: 'SDK', link: '/sdk/installation' },
      { text: 'API', link: '/api-reference/facilitator' },
      { text: 'Token', link: '/token/contract-addresses' },
      { text: 'Status', link: '/release-status' },
      { text: 'Website', link: 'https://privchain.io' }
    ],
    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Introduction', link: '/intro' },
          { text: 'Quickstart', link: '/quickstart' },
          { text: 'Release Status', link: '/release-status' }
        ]
      },
      {
        text: 'Protocol',
        items: [
          { text: 'x402 Compatibility', link: '/concepts/x402-compatibility' },
          { text: 'Privacy Pools', link: '/concepts/privacy-pools' },
          { text: 'zk-STARK Model', link: '/concepts/zk-starks' }
        ]
      },
      {
        text: 'SDK and API',
        items: [
          { text: 'SDK Installation', link: '/sdk/installation' },
          { text: 'Privacy Operations', link: '/sdk/privacy-operations' },
          { text: 'Facilitator API', link: '/api-reference/facilitator' }
        ]
      },
      {
        text: 'Token',
        items: [
          { text: 'Contract Addresses', link: '/token/contract-addresses' },
          { text: 'Token Utility', link: '/token/tokenomics' }
        ]
      },
      {
        text: 'Resources',
        items: [
          { text: 'FAQ', link: '/resources/faq' },
          { text: 'Links', link: '/resources/links' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/PrivChain' }
    ],
    footer: {
      message: 'Pre-release documentation. Security-first disclosures only.',
      copyright: '© 2026 PrivChain'
    },
    search: {
      provider: 'local'
    },
    editLink: {
      pattern: 'https://github.com/PrivChain/privchain-docs-public/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    }
  }
})
