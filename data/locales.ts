export const dictionary = {
  pt: {
    header: {
      about: "Sobre",
      experience: "Experiência",
      projects: "Projetos",
      stack: "Stack",
      contact: "Contato",
      hireMe: "Contrate-me",
      openMenu: "Abrir menu de navegação",
      closeMenu: "Fechar menu de navegação",
    },
    hero: {
      available: "Disponível para novos projetos",
      greeting: "Olá, eu sou",
      role: "Engenheiro de Software focado em Front-end",
      description:
        "Construo aplicações web escaláveis, performáticas e com excelente experiência do usuário. Atualmente atuo no Mercado Livre.",
      tagline: "React & Next.js focado em performance e escalabilidade",
      viewProjects: "Ver Projetos",
      contactMe: "Entrar em contato",
    },
    about: {
      title: "Sobre",
      me: "Mim",
      description1:
        "Sou Engenheiro de Software com experiência no desenvolvimento de aplicações web orientadas a produto e de alta escala. Trabalho atualmente no Mercado Livre, contribuindo para plataformas utilizadas por milhares de usuários.",
      bio: "Comecei minha jornada desenvolvendo interfaces simples e logo me apaixonei pelo ecossistema React. Desde então, tenho me dedicado a criar experiências de usuário fluídas e performáticas, atuando em projetos que impactam milhares de pessoas.",
      description2:
        "Gosto de transformar problemas complexos em soluções simples, com foco em performance, qualidade de código e colaboração. Tenho um perfil alegre e comunicativo, acredito em ambientes colaborativos e em evoluir produtos com responsabilidade técnica.",
      cards: {
        development: {
          title: "Desenvolvimento",
          description:
            "Especialista em React, Next.js e TypeScript, criando interfaces modernas e escaláveis.",
        },
        performance: {
          title: "Performance",
          description:
            "Foco em Core Web Vitals, otimização de bundle e rendering patterns avançados.",
        },
        scalability: {
          title: "Escalabilidade",
          description:
            "Experiência em aplicações de alto tráfego e arquitetura de micro-frontends.",
        },
      },
    },
    experience: {
      title: "Experiência",
      professional: "Profissional",
      readMore: "Ver descrição",
      readLess: "Ocultar descrição",
      items: [
        {
          company: "Mercado Livre",
          role: "Software Engineer",
          period: "Mai/2025 – Atual",
          description:
            "Desenvolvimento de soluções front-end para aplicações de alta escala e fluxos críticos de negócio, atuando com React, TypeScript e Next.js, integração com APIs, métricas e observabilidade.",
          skills: [
            "React",
            "TypeScript",
            "Next.js",
            "APIs",
            "Datadog",
            "Grafana",
            "New Relic",
          ],
        },
        {
          company: "SoftExpert",
          role: "Software Engineer",
          period: "Out/2024 – Abr/2025",
          description:
            "Atuação no time de Analytics, desenvolvendo dashboards e soluções orientadas a dados, com foco em performance, manutenção de código legado e apoio a iniciativas com IA.",
          skills: [
            "React",
            "TypeScript",
            "Analytics",
            "Amazon Bedrock",
            "Jest",
          ],
        },
        {
          company: "Sizebay",
          role: "Frontend Engineer",
          period: "Fev/2023 – Out/2024",
          description:
            "Desenvolvimento de produtos front-end escaláveis com foco em experiência do usuário, performance para usuarios que utilizam o provador virtual",
          skills: [
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Jest",
            "Cypress",
          ],
        },
        {
          company: "Achei Pneus",
          role: "Software Developer",
          period: "Dez/2022 – Fev/2023",
          description:
            "Atuação no desenvolvimento de soluções para e-commerce, trabalhando em front-end e back-end com foco em usabilidade e estabilidade.",
          skills: ["React", "Node.js", "SQL Server"],
        },
        {
          company: "GovOne",
          role: "Frontend Developer (Junior)",
          period: "Dez/2021 – Dez/2022",
          description:
            "Desenvolvimento de interfaces web responsivas e reutilizáveis em projetos de transformação digital no setor público.",
          skills: ["React", "TypeScript", "Styled Components"],
        },
      ],
    },
    projects: {
      title: "Projetos",
      recent: "Recentes",
      subtitle:
        "Alguns dos trabalhos que desenvolvi, focando em resolução de problemas reais e desafios técnicos.",
      viewAll: "Ver todos os projetos no GitHub",
      code: "Código",
      demo: "Live Demo",
      problem: "Problema:",
      solution: "Solução:",
      readCaseStudy: "Ver detalhes",
      items: [
        {
          title: "YourStats Spotify",
          description:
            "Visualização de estatísticas do Spotify: artistas e músicas mais ouvidas, playlists salvas e rankings personalizados. Requer login com conta Spotify.",
          problem:
            "Acesso limitado a estatísticas detalhadas no app nativo do Spotify.",
          solution:
            "Dashboard interativo utilizando a API oficial para visualização de dados.",
          tech: ["Next.js", "TypeScript", "Spotify API", "Tailwind CSS"],
          github: "https://github.com/notlesz/yourStats-Spotify",
          demo: "https://your-stats-spotify.vercel.app",
          image: null,
        },
        {
          title: "Flow Carousel",
          description:
            "Biblioteca React de carrossel de alta performance, leve (~18kb), responsiva e acessível. Suporte a gestos, navegação por teclado e zero layout shifts.",
          problem:
            "Carrosséis existentes eram pesados ou tinham problemas de CLS (Layout Shift).",
          solution: "Solução leve (~18kb), acessível e com performance nativa.",
          tech: ["React", "TypeScript", "SCSS", "NPM Package"],
          github: "https://github.com/notlesz/flow-carousel",
          demo: "https://flow-carousel.vercel.app",
          image: null,
        },
      ],
    },
    stack: {
      title: "Stack &",
      tools: "Ferramentas",
      subtitle:
        "Tecnologias com as quais trabalho no dia a dia para construir produtos confiáveis e escaláveis.",
    },
    quality: {
      title: "Qualidade &",
      bestPractices: "Boas Práticas",
      subtitle:
        "Acredito que código de qualidade é aquele que permite evoluir o produto com segurança. Por isso, trabalho com testes automatizados, boas práticas de arquitetura, observabilidade e melhoria contínua.",
      items: {
        tests: {
          title: "Testes Automatizados",
          desc: "Cobertura de testes unitários, integração e E2E para garantir refatorações seguras.",
        },
        performance: {
          title: "Performance First",
          desc: "Otimização de LCP, CLS e FID. Lazy loading, code splitting e otimização de assets.",
        },
        cleanCode: {
          title: "Clean Code",
          desc: "Arquitetura limpa, princípios SOLID e código autodocumentável.",
        },
        accessibility: {
          title: "Acessibilidade",
          desc: "Semântica HTML correta, suporte a leitores de tela e navegação por teclado (WCAG).",
        },
      },
    },
    contact: {
      title: "Vamos conversar?",
      subtitle:
        "Estou aberto a novas oportunidades, projetos desafiadores e boas ideias. Mande uma mensagem e vamos construir algo incrível juntos.",
      linkedin: "LinkedIn",
      email: "Enviar Email",
      rights: "Todos os direitos reservados.",
    },
  },
  en: {
    header: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      stack: "Stack",
      contact: "Contact",
      hireMe: "Hire Me",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      available: "Available for new projects",
      greeting: "Hello, I am",
      role: "Software Engineer focused on Front-end",
      description:
        "I build scalable, high-performance web applications with excellent user experience. Currently working at Mercado Livre.",
      tagline: "React & Next.js focused on performance and scalability",
      viewProjects: "View Projects",
      contactMe: "Contact Me",
    },
    about: {
      title: "About",
      me: "Me",
      description1:
        "I am a Software Engineer with experience in product-oriented and high-scale web application development. Currently working at Mercado Livre, contributing to platforms used by thousands of users.",
      bio: "I started my journey developing simple interfaces and soon fell in love with the React ecosystem. Since then, I have dedicated myself to creating fluid and performant user experiences, working on projects that impact thousands of people.",
      description2:
        "I like transforming complex problems into simple solutions, focusing on performance, code quality, and collaboration. I have a cheerful and communicative profile, I believe in collaborative environments and evolving products with technical responsibility.",
      cards: {
        development: {
          title: "Development",
          description:
            "Specialist in React, Next.js, and TypeScript, creating modern and scalable interfaces.",
        },
        performance: {
          title: "Performance",
          description:
            "Focus on Core Web Vitals, bundle optimization, and advanced rendering patterns.",
        },
        scalability: {
          title: "Scalability",
          description:
            "Experience in high-traffic applications and micro-frontends architecture.",
        },
      },
    },
    experience: {
      title: "Professional",
      professional: "Experience",
      readMore: "View description",
      readLess: "Hide description",
      items: [
        {
          company: "Mercado Livre",
          role: "Software Engineer",
          period: "May/2025 – Present",
          description:
            "Development of front-end solutions for high-scale applications and critical business flows, working with React, TypeScript and Next.js, API integration, metrics and observability.",
          skills: [
            "React",
            "TypeScript",
            "Next.js",
            "APIs",
            "Datadog",
            "Grafana",
            "New Relic",
          ],
        },
        {
          company: "SoftExpert",
          role: "Software Engineer",
          period: "Oct/2024 – Apr/2025",
          description:
            "Working in the Analytics team, developing dashboards and data-oriented solutions, focusing on performance, legacy code maintenance and support for AI initiatives.",
          skills: [
            "React",
            "TypeScript",
            "Analytics",
            "Amazon Bedrock",
            "Jest",
          ],
        },
        {
          company: "Sizebay",
          role: "Frontend Engineer",
          period: "Feb/2023 – Oct/2024",
          description:
            "Development of scalable front-end products focusing on user experience, performance and automated tests for e-commerce.",
          skills: [
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Jest",
            "Cypress",
          ],
        },
        {
          company: "Achei Pneus",
          role: "Software Developer",
          period: "Dec/2022 – Feb/2023",
          description:
            "Working on the development of e-commerce solutions, working on front-end and back-end focusing on usability and stability.",
          skills: ["React", "Node.js", "SQL Server"],
        },
        {
          company: "GovOne",
          role: "Frontend Developer (Junior)",
          period: "Dec/2021 – Dec/2022",
          description:
            "Development of responsive and reusable web interfaces in digital transformation projects in the public sector.",
          skills: ["React", "TypeScript", "Styled Components"],
        },
      ],
    },
    projects: {
      title: "Recent",
      recent: "Projects",
      subtitle:
        "Some of the work I developed, focusing on solving real problems and technical challenges.",
      viewAll: "View all projects on GitHub",
      code: "Code",
      demo: "Live Demo",
      problem: "Problem:",
      solution: "Solution:",
      readCaseStudy: "View details",
      items: [
        {
          title: "YourStats Spotify",
          description:
            "View your Spotify statistics: top artists, top tracks, saved playlists, and custom rankings. Secure login with your Spotify account.",
          problem:
            "Limited access to detailed statistics in the native Spotify app.",
          solution:
            "Interactive dashboard using the official API for data visualization.",
          tech: ["Next.js", "TypeScript", "Spotify API", "Tailwind CSS"],
          github: "https://github.com/notlesz/yourStats-Spotify",
          demo: "https://your-stats-spotify.vercel.app",
          image: null,
        },
        {
          title: "Flow Carousel",
          description:
            "High-performance, lightweight (~18kb), responsive, and accessible React carousel library. Supports gestures, keyboard navigation, and zero layout shifts.",
          problem: "Existing carousels were heavy or had layout shift issues.",
          solution:
            "Lightweight (~18kb), accessible, and native performance solution.",
          tech: ["React", "TypeScript", "SCSS", "NPM Package"],
          github: "https://github.com/notlesz/flow-carousel",
          demo: "https://flow-carousel.vercel.app",
          image: null,
        },
      ],
    },
    stack: {
      title: "Stack &",
      tools: "Tools",
      subtitle:
        "Technologies I work with daily to build reliable and scalable products.",
    },
    quality: {
      title: "Quality &",
      bestPractices: "Best Practices",
      subtitle:
        "I believe that quality code allows for safe product evolution. That's why I work with automated tests, architectural best practices, observability, and continuous improvement.",
      items: {
        tests: {
          title: "Automated Tests",
          desc: "Unit, integration, and E2E test coverage to ensure safe refactoring.",
        },
        performance: {
          title: "Performance First",
          desc: "LCP, CLS, and FID optimization. Lazy loading, code splitting, and asset optimization.",
        },
        cleanCode: {
          title: "Clean Code",
          desc: "Clean architecture, SOLID principles, and self-documenting code.",
        },
        accessibility: {
          title: "Accessibility",
          desc: "Correct HTML semantics, screen reader support, and keyboard navigation (WCAG).",
        },
      },
    },
    contact: {
      title: "Let's talk?",
      subtitle:
        "I am open to new opportunities, challenging projects, and good ideas. Send a message and let's build something amazing together.",
      linkedin: "LinkedIn",
      email: "Send Email",
      rights: "All rights reserved.",
    },
  },
};
