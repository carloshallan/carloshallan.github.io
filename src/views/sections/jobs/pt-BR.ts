import type { Job } from '@/types'
import { workPeriod } from './workPeriod'

// Os cargos ficam em inglês, como no currículo em português
const jobs: Array<Job> = [
  {
    title: 'Founder & Full Stack Engineer',
    subtitle: 'Creative Olympus',
    date: `Dez 2021 - Atual (${workPeriod('2021-12-16', null, 'pt-BR')})`,
    jobDescription: {
      description:
        'Empresa de software que fundei. Por ela, desenvolvo e vendo meus próprios produtos, o Momo e o Dédalo, e atendo estúdios e empresas como prestador de serviços, por isso os períodos dos clientes se sobrepõem.',
      clients: [
        {
          name: 'PUC-Rio Tecgraf',
          tag: 'cliente atual',
          role: 'Software Engineer',
          date: 'Dez 2026 - Atual',
          highlights: [
            'Melhoro o código e a escalabilidade de um produto voltado à saúde, formado por 4 projetos em React, TypeScript e Tailwind CSS.',
            'Desenvolvo a API back-end em Node.js, com Drizzle ORM e PostgreSQL.',
            'Criei e mantenho o design system do produto.'
          ]
        },
        {
          name: 'Momo',
          tag: 'produto próprio',
          role: 'Founder, Engineer e Designer',
          date: '2022 - Atual',
          highlights: [
            'Criei do zero um app desktop para escritores, que guarda os textos no próprio computador, e o transformei em um produto com usuários pagantes.',
            'Desenvolvi o app em Tauri 2 (Rust), React e TypeScript para Windows (Microsoft Store), macOS e Linux.',
            'Lancei o Momo Draft para iOS e Android (Tauri 2), com sincronização criptografada de ponta a ponta com o computador.',
            'Construí a API em Django 5, DRF e PostgreSQL: contas, licenças, pagamentos (Stripe e Mercado Pago) e distribuição de versões.',
            'Fiz o site de vendas com checkout em 3 idiomas (React, Tailwind CSS e Framer Motion).'
          ]
        },
        {
          name: 'Dédalo',
          tag: 'produto próprio',
          role: 'Founder, Engineer e Designer',
          date: '2026 - Atual',
          highlights: [
            'Criei um app desktop em Rust puro que diagrama livros impressos e exporta o miolo pronto para a gráfica ou para a impressão sob demanda.',
            'Usei um motor de composição só (Typst) para a tela e para o PDF, e um teste garante que o preview e o arquivo final têm as mesmas páginas.',
            'Construí a interface nativa em GPUI para macOS, Windows e Linux, com atualização automática no Mac e licença vendida no site do Momo.',
            'Fiz a importação de projetos do Momo, que chegam com capítulos, seções e capa já montados.'
          ]
        },
        {
          name: 'Roof Studio',
          tag: 'estúdio de animação',
          role: 'Software Engineer | Pipeline Technical Director',
          date: 'Nov 2021 - Dez 2026 (5 anos e 2 meses)',
          highlights: [
            'Projetei e desenvolvi a pipeline de produção 3D do estúdio, integrando o ShotGrid (Autodesk Flow Production Tracking) a aplicações próprias e plugins para Maya.',
            'Migrei a infraestrutura para um ambiente remoto de baixo custo, o que permitiu o trabalho remoto com segurança, antes restrito ao escritório.',
            'Desenvolvi ferramentas desktop (Tauri e React, Electron e Vue.js, PySide6), entre elas um app de busca visual usado no filme de 100 anos da revista The New Yorker.',
            'Impacto: a pipeline e a infraestrutura que construí tornaram viável a operação do estúdio com baixo custo, integrando produção, financeiro e marketing.'
          ]
        },
        {
          name: 'Hype Animation',
          tag: 'longa-metragem',
          role: 'Software Engineer | Maya Tools Developer',
          date: 'Nov 2025 - Mai 2026',
          highlights: [
            'Desenvolvi ferramentas para o Maya que aceleraram os ajustes de cenas na produção de Galinha Pintadinha – O Filme, o primeiro longa da franquia, lançado nos cinemas em outubro de 2026.'
          ]
        },
        {
          name: 'Assembly',
          tag: 'estúdio de VFX',
          role: 'Software Engineer e Designer',
          date: 'Jan 2024 - Dez 2024 (1 ano)',
          highlights: [
            'Substituí planilhas extensas por um CRM completo, que conduzi do design de UX até o deploy (React, TypeScript, Flask, MySQL, Docker e AWS).',
            'Integrei o CRM ao Flow Production Tracking, o que facilitou a análise de custos.',
            'Impacto: processos internos até 70% mais ágeis.'
          ]
        },
        {
          name: 'Tangerine',
          role: 'Software Engineer e UX/UI Designer',
          date: 'Fev 2022 - Set 2023 (1 ano e 8 meses)',
          highlights: [
            'Desenvolvi do zero duas aplicações integradas de treinamento em segurança alimentar, cuidando da arquitetura, do design e da implementação (Next.js, TypeScript, Chakra UI e Firebase).',
            'Impacto: a ideia virou um produto completo, disponível em 3 idiomas.'
          ]
        },
        {
          name: 'Streetwise',
          role: 'Software Engineer',
          date: 'Jul 2023 - Out 2023 (4 meses)',
          highlights: [
            'Desenvolvi uma extensão para o After Effects que automatiza a criação de versões de vídeos publicitários (React, TypeScript e ExtendScript).',
            'Impacto: os artistas deixaram de montar cada versão à mão, e as várias versões de um mesmo filme passaram a sair em bem menos tempo.'
          ]
        }
      ]
    }
  },
  {
    title: 'Pipeline Front End Engineer',
    subtitle: 'Wildlife Studios',
    date: 'Mai 2018 - Nov 2021 (3 anos e 7 meses, tempo integral)',
    jobDescription: {
      description:
        'Atuei como Front End Engineer e UX/UI Designer, criando ferramentas e integrações para a pipeline de produção de games, usadas por animadores, motion designers e desenvolvedores de pipeline.',
      title: 'Destaques:',
      listOfStack: [
        {
          description:
            'Criei design systems em React e Qt, usados por desenvolvedores front-end e designers.'
        },
        {
          description:
            'Desenvolvi plugins para Maya, extensões para After Effects, aplicativos desktop e automações para o ShotGrid na pipeline de arte.'
        },
        {
          description:
            'Impacto: redução de 60% a 80% no tempo de desenvolvimento das equipes de design, front-end, pipeline e criação.'
        },
        {
          description:
            'Stack: JavaScript, Vue.js, React, Electron, Node.js, Python, PySide, Django, PostgreSQL, MySQL.'
        }
      ]
    }
  },
  {
    title: 'UI/UX Designer e Front End Engineer',
    subtitle: 'O2 Filmes (freela)',
    date: 'Nov 2019 - Mar 2020 (5 meses)',
    jobDescription: {
      description:
        'Criei uma ferramenta de gestão de projetos para uma produtora de filmes, da identidade visual e dos protótipos de UX até o front-end.',
      title: 'Destaques:',
      listOfStack: [
        {
          description:
            'Criei a marca e a identidade visual do produto, além dos fluxos e das telas no Adobe XD.'
        },
        {
          description:
            'Desenvolvi a maior parte do front-end em React, integrado a um back-end em Flask.'
        },
        {
          description:
            'Impacto: processos padronizados e menos idas e vindas entre as equipes de criação e de gestão.'
        }
      ]
    }
  },
  {
    title: 'UI/UX Design Director e Front End Engineer',
    subtitle: 'Nuvem Agência',
    date: 'Set 2014 - Mai 2018 (3 anos e 9 meses)',
    jobDescription: {
      description:
        'Liderei o desenvolvimento de sites e sistemas para os clientes da agência, do início ao fim, unindo estratégia de UX, prototipação de interfaces e front-end. Também cuidava do atendimento e das vendas.',
      title: 'Destaques:',
      listOfStack: [
        {
          description:
            'Stack: JavaScript puro, PHP, MySQL, WordPress, Sketch, Inkscape.'
        }
      ]
    }
  },
  {
    title: 'Experiências anteriores',
    subtitle: 'Design, marketing e suporte de TI',
    date: '2011 - 2016',
    jobDescription: {
      description:
        'Experiências que me trouxeram para o desenvolvimento de software, passando por design, sites e suporte.',
      title: 'Funções:',
      listOfStack: [
        {
          description:
            'Accelera Vendas (Mar 2014 - Nov 2016): Gerente de Marketing Digital e Desenvolvedor Web Júnior. Cuidava de sites em WordPress, campanhas e da coordenação da equipe.'
        },
        {
          description:
            'Unitecnologia (Mar 2014 - Set 2014): Suporte Técnico de TI e Desenvolvedor Júnior. Fazia suporte, treinamento de clientes e manutenção de banco de dados.'
        },
        {
          description:
            'Designer autônomo (2012 - 2014): trabalhei com design gráfico do fim de 2012 até o início de 2014, quando entrei na Accelera Vendas.'
        },
        {
          description:
            'Técnico em manutenção de computadores, autônomo (2011 - 2012): montagem, manutenção e suporte de computadores.'
        }
      ]
    }
  }
]

export default jobs
