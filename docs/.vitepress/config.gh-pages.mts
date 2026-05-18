import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/quantum-learning/',
  title: "Quantum",
  description: "从零开始学习量子力学的知识体系——微积分、线性代数、实分析、泛函分析到量子力学",
  lang: 'zh-CN',

  head: [
    ['link', { rel: 'icon', href: '/quantum-learning/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#6366f1' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['link', { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/katex@0.16.21/dist/katex.min.css' }],
    ['script', { src: 'https://cdn.jsdelivr.net/npm/katex@0.16.21/dist/katex.min.js', defer: '' }],
    ['script', { src: 'https://cdn.jsdelivr.net/npm/katex@0.16.21/dist/contrib/auto-render.min.js', defer: '' }],
  ],

  themeConfig: {
    logo: '/quantum-learning/favicon.svg',

    nav: [
      { text: '首页', link: '/quantum-learning/' },
      { text: '微积分基础', link: '/quantum-learning/00-微积分与线性代数基础/01-函数与极限' },
      { text: '实分析', link: '/quantum-learning/01-实分析/01-集合论基础' },
      { text: '泛函分析', link: '/quantum-learning/02-泛函分析/01-赋范线性空间' },
      { text: '量子力学', link: '/quantum-learning/03-量子力学/01-历史背景与基本假设' },
    ],

    sidebar: [
      {
        text: '00 微积分与线性代数基础',
        base: '/quantum-learning/00-微积分与线性代数基础',
        collapsed: false,
        items: [
          { text: '01 函数与极限', link: '/01-函数与极限' },
          { text: '02 导数与微分', link: '/02-导数与微分' },
          { text: '03 积分学', link: '/03-积分学' },
          { text: '04 向量与矩阵', link: '/04-向量与矩阵' },
          { text: '05 线性方程组与特征值', link: '/05-线性方程组与特征值' },
        ]
      },
      {
        text: '01 实分析',
        base: '/quantum-learning/01-实分析',
        collapsed: true,
        items: [
          { text: '01 集合论基础', link: '/01-集合论基础' },
          { text: '02 实数系', link: '/02-实数系' },
          { text: '03 序列与级数', link: '/03-序列与级数' },
          { text: '04 度量空间与拓扑', link: '/04-度量空间与拓扑' },
          { text: '05 连续性与一致连续性', link: '/05-连续性与一致连续性' },
          { text: '06 黎曼积分', link: '/06-黎曼积分' },
          { text: '07 测度论初步', link: '/07-测度论初步' },
          { text: '08 勒贝格积分', link: '/08-勒贝格积分' },
        ]
      },
      {
        text: '02 泛函分析',
        base: '/quantum-learning/02-泛函分析',
        collapsed: true,
        items: [
          { text: '01 赋范线性空间', link: '/01-赋范线性空间' },
          { text: '02 巴拿赫空间', link: '/02-巴拿赫空间' },
          { text: '03 希尔伯特空间', link: '/03-希尔伯特空间' },
          { text: '04 线性算子与泛函', link: '/04-线性算子与泛函' },
          { text: '05 谱理论初步', link: '/05-谱理论初步' },
        ]
      },
      {
        text: '03 量子力学',
        base: '/quantum-learning/03-量子力学',
        collapsed: true,
        items: [
          { text: '01 历史背景与基本假设', link: '/01-历史背景与基本假设' },
          { text: '02 态与算符', link: '/02-态与算符' },
          { text: '03 薛定谔方程', link: '/03-薛定谔方程' },
          { text: '04 一维势阱问题', link: '/04-一维势阱问题' },
          { text: '05 角动量与自旋', link: '/05-角动量与自旋' },
          { text: '06 微扰论与近似方法', link: '/06-微扰论与近似方法' },
          { text: '07 多体系统与全同粒子', link: '/07-多体系统与全同粒子' },
        ]
      },
      {
        text: '04 进阶专题',
        base: '/quantum-learning/04-进阶专题',
        collapsed: true,
        items: [
          { text: '01 量子纠缠与贝尔不等式', link: '/01-量子纠缠与贝尔不等式' },
          { text: '02 路径积分', link: '/02-路径积分' },
          { text: '03 量子场论初步', link: '/03-量子场论初步' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/whale-zhou/quantum-learning' }
    ],

    editLink: {
      pattern: 'https://github.com/whale-zhou/quantum-learning/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    footer: {
      message: '以最严谨的态度，从零开始理解量子世界',
      copyright: 'Copyright © 2026 Quantum Learning'
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档...', buttonAriaLabel: '搜索' },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除搜索条件',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关结果',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    }
  },

  markdown: {
    math: true,
    lineNumbers: true,
  },
})
