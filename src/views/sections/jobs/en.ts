import type { Job } from '@/types'
import { workPeriod } from './workPeriod'

const jobs: Array<Job> = [
  {
    title: 'Founder & Full Stack Engineer',
    subtitle: 'Creative Olympus',
    date: `Dec 2021 - Present (${workPeriod('2021-12-16', null, 'en')})`,
    jobDescription: {
      description:
        'Software company I founded (Brazilian PJ). Through it I build and sell my own products, Momo and Dédalo, and work as a contractor for studios and companies, which is why the client periods overlap.',
      clients: [
        {
          name: 'PUC-Rio Tecgraf',
          tag: 'current client',
          role: 'Software Engineer',
          date: 'Dec 2026 - Present',
          highlights: [
            'Improving the codebase and scalability of a healthcare product made up of 4 projects in React, TypeScript, and Tailwind CSS.',
            'Developing the back-end API in Node.js with Drizzle ORM and PostgreSQL.',
            'Created and maintain the product’s design system.'
          ]
        },
        {
          name: 'Momo',
          tag: 'own product',
          role: 'Founder, Engineer, and Designer',
          date: '2022 - Present',
          highlights: [
            'Took a local-first desktop app for novelists from zero to a commercial product with paying users.',
            'Built the app in Tauri 2 (Rust), React, and TypeScript for Windows (Microsoft Store), macOS, and Linux.',
            'Shipped Momo Draft for iOS and Android (Tauri 2), with end-to-end encrypted sync to the desktop.',
            'Built the Django 5, DRF, and PostgreSQL API for accounts, licensing, payments (Stripe and Mercado Pago), and releases.',
            'Built the marketing website with checkout in 3 languages (React, Tailwind CSS, Framer Motion).'
          ]
        },
        {
          name: 'Dédalo',
          tag: 'own product',
          role: 'Founder, Engineer, and Designer',
          date: '2026 - Present',
          highlights: [
            'Created a desktop app in pure Rust that lays out printed books and exports the interior ready for the printer or print-on-demand.',
            'Used a single composition engine (Typst) for the screen and the PDF, so a test guarantees that the preview and the final file have the same pages.',
            'Built the native UI in GPUI for macOS, Windows, and Linux, with auto-updates on the Mac and a license sold on the Momo website.',
            'Built the import of Momo projects, which arrive with chapters, sections, and cover already in place.'
          ]
        },
        {
          name: 'Roof Studio',
          tag: 'animation studio',
          role: 'Software Engineer | Pipeline Technical Director',
          date: 'Nov 2021 - Dec 2026 (5 years and 2 months)',
          highlights: [
            'Designed and built the 3D production pipeline, integrating ShotGrid (Autodesk Flow Production Tracking) with custom apps and Maya plugins.',
            'Moved the studio to a low-cost remote infrastructure, enabling secure remote work that was previously limited to the office.',
            'Built desktop tools (Tauri + React, Electron + Vue.js, PySide6), including a visual search app used in the film for The New Yorker’s 100th anniversary.',
            'Impact: the pipeline and infrastructure I built made it viable to run the studio at low cost, connecting production, finance, and marketing.'
          ]
        },
        {
          name: 'Hype Animation',
          tag: 'feature film',
          role: 'Software Engineer | Maya Tools Developer',
          date: 'Nov 2025 - May 2026',
          highlights: [
            'Built Maya tools that sped up scene adjustments in the production of Galinha Pintadinha – O Filme, the franchise’s first feature film, released in theaters in October 2026.'
          ]
        },
        {
          name: 'Assembly',
          tag: 'VFX studio',
          role: 'Software Engineer and Designer',
          date: 'Jan 2024 - Dec 2024 (1 year)',
          highlights: [
            'Replaced large spreadsheets with a full CRM, from UX design to deployment (React, TypeScript, Flask, MySQL, Docker, AWS).',
            'Integrated it with Flow Production Tracking to make cost evaluation easier.',
            'Impact: internal processes up to 70% faster.'
          ]
        },
        {
          name: 'Tangerine',
          role: 'Software Engineer and UX/UI Designer',
          date: 'Feb 2022 - Sep 2023 (1 year and 8 months)',
          highlights: [
            'Built two integrated food-safety training apps from scratch: architecture, design, and implementation (Next.js, TypeScript, Chakra UI, Firebase).',
            'Impact: an idea turned into a complete product, translated into 3 languages.'
          ]
        },
        {
          name: 'Streetwise',
          role: 'Software Engineer',
          date: 'Jul 2023 - Oct 2023 (4 months)',
          highlights: [
            'Built an After Effects extension that automates versioning of advertising videos (React, TypeScript, ExtendScript).',
            'Impact: artists no longer build each version by hand, so multiple versions of the same spot ship in far less time.'
          ]
        }
      ]
    }
  },
  {
    title: 'Pipeline Front End Engineer',
    subtitle: 'Wildlife Studios',
    date: 'May 2018 - Nov 2021 (3 years and 7 months, full time)',
    jobDescription: {
      description:
        'Built tools and integrations for the game production pipeline, serving animators, motion designers, and pipeline developers, as a Front End Engineer and UX/UI Designer.',
      title: 'Highlights:',
      listOfStack: [
        {
          description:
            'Designed and implemented design systems (React and Qt) used by frontend developers and designers.'
        },
        {
          description:
            'Created Maya plugins, After Effects extensions, desktop apps, and ShotGrid automations for the art pipeline.'
        },
        {
          description:
            'Impact: 60% to 80% shorter development time across design, frontend, pipeline, and creative teams.'
        },
        {
          description:
            'Stack: JavaScript, Vue.js, React, Electron, Node.js, Python, PySide, Django, PostgreSQL, MySQL.'
        }
      ]
    }
  },
  {
    title: 'UI/UX Designer and Front End Engineer',
    subtitle: 'O2 Filmes (freelance client)',
    date: 'Nov 2019 - Mar 2020 (5 months, contract)',
    jobDescription: {
      description:
        'Designed and built a project management tool for a film production company, from branding and UX prototypes to the front end.',
      title: 'Highlights:',
      listOfStack: [
        {
          description:
            'Created the brand and product identity, and designed workflows and screens in Adobe XD.'
        },
        {
          description:
            'Developed most of the front end in React, integrated with a Flask backend.'
        },
        {
          description:
            'Impact: standardized processes and fewer handoffs between creative and management teams.'
        }
      ]
    }
  },
  {
    title: 'UI/UX Design Director and Front End Engineer',
    subtitle: 'Nuvem Agência',
    date: 'Sep 2014 - May 2018 (3 years and 9 months)',
    jobDescription: {
      description:
        'Led end-to-end development of websites and monolithic systems for agency clients, combining UX strategy, UI prototyping, and front-end development. Also handled client service and sales.',
      title: 'Highlights:',
      listOfStack: [
        {
          description:
            'Stack: vanilla JavaScript, PHP, MySQL, WordPress, Sketch, Inkscape.'
        }
      ]
    }
  },
  {
    title: 'Earlier experience',
    subtitle: 'Design, marketing, and IT support',
    date: '2011 - 2016',
    jobDescription: {
      description:
        'Roles that led me into software development, working with design, websites, and support.',
      title: 'Roles:',
      listOfStack: [
        {
          description:
            'Accelera Vendas (Mar 2014 - Nov 2016) — Digital Marketing Manager and Junior Web Developer: WordPress sites, campaigns, and team coordination.'
        },
        {
          description:
            'Unitecnologia (Mar 2014 - Sep 2014) — IT Technical Support and Junior Developer: support, client training, and database maintenance.'
        },
        {
          description:
            'Freelance designer (2012 - 2014): graphic design work from late 2012 until early 2014, when I joined Accelera Vendas.'
        },
        {
          description:
            'Freelance computer maintenance technician (2011 - 2012): assembling, repairing, and supporting computers.'
        }
      ]
    }
  }
]

export default jobs
