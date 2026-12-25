const PROJECTS = {
  ru: [
    {
      number: '01',
      title: 'API Documentation & Integration Analysis',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      subtitle: 'API-контракты и интеграционные сценарии',
      illustration: 'api-exchange',
      alt: 'Два набора LEGO, соединённые для обмена деталями',
      intro: 'Проект показывает, как описывать взаимодействие программ через API: структуру запросов и ответов, правила обмена данными и сценарии интеграции.',
      tasks: ['Структурирую описание API и интеграционных сценариев.', 'Разбираю параметры, схемы запросов и ответов.', 'Сверяю документацию с примерами и контрактами.', 'Проверяю примеры OpenAPI 3.1 (AJV 2020-12) и связываю REST/SOAP кейсы со стендами .NET 8.'],
      plain: 'Документирую правила, по которым программы обмениваются данными.',
    },


    {
      number: '02',
      title: 'Architecture Case Studies',
      url: './architecture-case-studies.html',
      subtitle: 'Архитектурные кейсы на основе репозиториев',
      illustration: 'architecture-models',
      alt: 'Несколько архитектурных моделей LEGO',
      intro: 'Подборка кейсов по устройству программных систем: компоненты, интерфейсы, взаимодействия и архитектурные представления. Каждый кейс связан с исходным репозиторием и доступными артефактами.',
      tasks: ['Изучаю структуру выбранных программных систем.', 'Выделяю компоненты и границы ответственности.', 'Показываю связи и последовательности взаимодействия.', 'Сверяю архитектурные описания с материалами репозитория.'],
      plain: 'Показываю устройство системы через компоненты, связи и сценарии взаимодействия.',
    },
    {
      number: '03',
      title: 'Network Schedule Documentation',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      subtitle: 'Сетевые протоколы, маршрутизация и расписания',
      illustration: 'network',
      alt: 'LEGO-сеть: узлы соединены каналами с центральным коммутатором, по каналам передаются пакеты',
      intro: 'Документационный кейс по сетевым взаимодействиям: топологии SpaceWire и Ethernet, передача пакетов, wormhole routing, условия deadlock и распределение временных слотов.',
      tasks: ['Описываю топологии SpaceWire и Ethernet.', 'Разбираю формат и движение пакетов, включая wormhole routing.', 'Фиксирую условия возникновения deadlock.', 'Анализирую расписание временных слотов и возможные конфликты.'],
      plain: 'Объясняю сетевой обмен и ограничения, которые влияют на доставку пакетов.',
    },
    {
      number: '04',
      title: 'QuietGridLabs C4 Editor',
      url: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
      repoUrl: 'https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor',
      subtitle: 'Редактор архитектурных представлений C4',
      illustration: 'ducks',
      alt: 'Жёлтые LEGO-утята соединены линиями и стрелками, показывающими связи между элементами архитектуры',
      intro: 'Инструмент для визуального представления программной архитектуры. Позволяет размещать элементы системы, показывать связи между ними и рассматривать структуру на уровнях C4.',
      tasks: ['Представляю компоненты системы отдельными элементами.', 'Задаю связи и направления взаимодействия.', 'Использую уровни C4 для разных архитектурных представлений.', 'Делаю структуру и зависимости наглядными.'],
      plain: 'Собираю архитектурную картину из компонентов и связей.',
    },

    {
      number: '05',
      title: 'Agentic AI Workbench',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      subtitle: 'Прототип многоэтапного AI-agent workflow',
      illustration: 'agent-workbench',
      alt: 'LEGO-блоки Analyst, Architect, Developer, Technical Writer и QA соединены в команду AI-агентов',
      intro: 'Прототип рабочего процесса с пятью ролями: Analyst, Architect, Developer, Technical Writer и QA. Результаты этапов передаются дальше в виде типизированных артефактов.',
      tasks: ['Реализованы пять ролей: Analyst, Architect, Developer, Technical Writer и QA.', 'Поддерживаются детерминированный demo-режим, локальная Ollama и удалённый LLM API.', 'Между этапами передаются типизированные артефакты.', 'AI Evaluation Lab помогает оценивать ответы на тестовых задачах.', 'Автоматическая оценка не заменяет проверку человеком.'],
      plain: 'Прототип показывает, как организовать работу нескольких ИИ-агентов и проверять их результаты по этапам.',
      
    },


    {
      number: '06',
      title: 'Film Optics Analyzer',
      url: './film-optics-analyzer.html',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      urlLabel: 'Открыть проект',
      subtitle: 'Python-инструмент для расчёта тонкоплёночной оптики',
      illustration: 'optics',
      alt: 'Свет проходит через несколько тонких оптических слоёв',
      intro: 'Open-source Python-приложение под лицензией MIT для расчёта оптических характеристик многослойных тонкоплёночных структур. Включает CLI, обработку файлов FilmMgr и настольный GUI. Репозиторий GitHub',
      tasks: ['Читаю и разбираю файлы FilmMgr формата .dan.', 'Рассчитываю спектральные коэффициенты отражения R, пропускания T и поглощения A.', 'Сверяю результаты с контрольными примерами.', 'Поддерживаю CLI и графическое приложение.', 'Публикую Python-дистрибутивы и сборки GUI для Linux и Windows.'],
      plain: 'Программа рассчитывает отражение, пропускание и поглощение света в многослойной структуре.',
    }
  ],
  en: [
    {
      number: '01',
      title: 'API Documentation & Integration Analysis',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      subtitle: 'API contracts and integration scenarios',
      illustration: 'api-exchange',
      alt: 'Two LEGO sets connected to exchange parts',
      intro: 'This project demonstrates how to document application interfaces: request and response structures, data-exchange rules, and integration scenarios.',
      tasks: ['Structure API and integration documentation.', 'Review request and response schemas and parameters.', 'Compare documentation with examples and available contracts.', 'Validate OpenAPI 3.1 examples (AJV 2020-12) and link REST/SOAP case studies with .NET 8 stands.'],
      plain: 'I document the rules that allow applications to exchange data.',
    },


    {
      number: '02',
      title: 'Architecture Case Studies',
      url: './architecture-case-studies.html',
      subtitle: 'Repository-based architecture case studies',
      illustration: 'architecture-models',
      alt: 'Several LEGO architecture models',
      intro: 'A collection of software architecture case studies covering components, interfaces, interactions, and architecture views. Each case links to its source repository and available artifacts.',
      tasks: ['Study the structure of selected software systems.', 'Identify components and responsibility boundaries.', 'Describe relationships and interaction sequences.', 'Compare architecture descriptions with repository evidence.'],
      plain: 'I explain systems through their components, relationships, and interaction scenarios.',
    },
    {
      number: '03',
      title: 'Network Schedule & Technical Documentation',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      subtitle: 'Network protocols, routing, and scheduling',
      illustration: 'network',
      alt: 'LEGO network: nodes connected through channels to a central switch, with packets in transit',
      intro: 'A technical documentation case covering SpaceWire and Ethernet topologies, packet transfer, wormhole routing, deadlock conditions, and time-slot allocation.',
      tasks: ['Document SpaceWire and Ethernet topologies.', 'Describe packet structure and routing, including wormhole routing.', 'Record conditions that can lead to deadlock.', 'Analyze time-slot schedules and possible conflicts.'],
      plain: 'I explain network data exchange and constraints that affect packet delivery.',
    },
    {
      number: '04',
      title: 'QuietGridLabs C4 Editor',
      url: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
      repoUrl: 'https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor',
      subtitle: 'C4 architecture diagram editor',
      illustration: 'ducks',
      alt: 'Yellow LEGO ducklings connected by lines and arrows that show architecture relationships',
      intro: 'A tool for visualizing software architecture. It lets users place system elements, show their relationships, and represent the system at C4 levels.',
      tasks: ['Represent system components as separate elements.', 'Define relationships and interaction directions.', 'Use C4 levels for different architecture views.', 'Make system structure and dependencies visible.'],
      plain: 'I build an architecture view from system components and relationships.',
    },

    {
      number: '05',
      title: 'Agentic AI Workbench',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      subtitle: 'Multi-stage AI-agent workflow prototype',
      illustration: 'agent-workbench',
      alt: 'LEGO blocks representing Analyst, Architect, Developer, Technical Writer and QA agents',
      intro: 'A workflow prototype with five roles: Analyst, Architect, Developer, Technical Writer, and QA. Outputs are passed between stages as typed artifacts.',
      tasks: ['Implements five roles: Analyst, Architect, Developer, Technical Writer, and QA.', 'Supports deterministic demo, local Ollama, and remote LLM API modes.', 'Passes typed artifacts between workflow stages.', 'Includes an AI Evaluation Lab for test-task evaluation.', 'Automated scoring does not replace human review.'],
      plain: 'A prototype showing how multiple AI agents can work in stages and have their outputs evaluated.',
      
    },


    {
      number: '06',
      title: 'Film Optics Analyzer',
      url: './film-optics-analyzer.html',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      urlLabel: 'Open project',
      subtitle: 'Python tool for thin-film optical calculations',
      illustration: 'optics',
      alt: 'Light passing through several thin optical layers',
      intro: 'An open-source Python application under the MIT license for calculating optical properties of multilayer thin-film structures. It includes a CLI, FilmMgr file handling, and a desktop GUI. GitHub repository',
      tasks: ['Parse FilmMgr .dan project files.', 'Calculate spectral reflectance R, transmittance T, and absorption A.', 'Compare results with reference cases.', 'Provide a CLI and desktop GUI.', 'Publish Python distributions and GUI builds for Linux and Windows.'],
      plain: 'The application calculates reflection, transmission, and absorption in multilayer structures.',
    }
  ],
};

export default PROJECTS;
