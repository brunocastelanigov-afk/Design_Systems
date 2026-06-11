/**
 * @file config.mts
 * @description Configuração principal do portal de documentação VitePress para o Swipe-File de Design Systems.
 * Define o menu de navegação, a barra lateral (sidebar) e as configurações globais do tema.
 */

import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Design Systems Swipe-File",
  description: "Um swipe-file de design-systems pessoais e referências de UI.",
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: 'Início', link: '/' },
      { text: 'SaaS Agent', link: '/saas-agent/' },
      { text: 'Silver Bullet', link: '/silverbullet/' },
      { text: 'Dashboard (XBOARD)', link: '/dashboard/' },
      { text: 'Personal Sales Page', link: '/personal-sales-page/' }
    ],
    sidebar: {
      '/saas-agent/': [
        {
          text: 'SaaS Agent DS',
          items: [
            { text: 'Introdução & Tokens', link: '/saas-agent/' },
            { text: 'Componentes UI', link: '/saas-agent/components' }
          ]
        }
      ],
      '/silverbullet/': [
        {
          text: 'Silver Bullet DS',
          items: [
            { text: 'Introdução & Design', link: '/silverbullet/' },
            { text: 'Customização de Tokens', link: '/silverbullet/customization' },
            { text: 'Componentes & Showcase', link: '/silverbullet/components' }
          ]
        }
      ],
      '/dashboard/': [
        {
          text: 'Dashboard (XBOARD) DS',
          items: [
            { text: 'Introdução & Tokens', link: '/dashboard/' },
            { text: 'Componentes UI', link: '/dashboard/components' },
            { text: 'Catálogo Visual', link: '/dashboard/catalog' }
          ]
        }
      ],
      '/personal-sales-page/': [
        {
          text: 'Personal Sales Page DS',
          items: [
            { text: 'Introdução & Tokens', link: '/personal-sales-page/' },
            { text: 'Componentes UI', link: '/personal-sales-page/components' },
            { text: 'Catálogo Visual', link: '/personal-sales-page/catalog' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/brunocastelanigov-afk/Design_Systems' }
    ],
    footer: {
      message: 'Criado para referências rápidas de UI & UX.',
      copyright: 'Copyright © 2026-present Bruno Govas'
    }
  }
})
