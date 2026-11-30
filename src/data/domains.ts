import photonicsAnimation from '../assets/photonics_animation.gif'
import interconnectAnimation from '../assets/Interconnect.gif'
import aiAnimation from '../assets/Multi_agnet.png'
import lifeScienceAnimation from '../assets/Design_biologics.png'

export interface DomainItem {
  id: number
  title: string
  subtitle: string
  description: string
  image: string
  imageAlt: string
  category: string
}

export interface DomainConfig {
  id: 'quantum' | 'ai' | 'life-science'
  title: string
  summary: string
  summaryColor: string
  accentColor: string
  accentGradient: string
  modalGradient: string
  align: 'left' | 'right'
  items: DomainItem[]
}

export const domains: DomainConfig[] = [
  {
    id: 'quantum',
    title: 'Quantum Technology',
    summary:
      'Our quantum research division is at the forefront of developing revolutionary quantum technologies that will transform industries like telecommunication, finance and healthcare.',
    summaryColor: 'gray.300',
    accentColor: '#8a8a8aff',
    accentGradient: 'linear(135deg, #eeeeeeff 0%, #a1a1a1ff 100%)',
    modalGradient: 'linear(135deg, #667eea 0%, #764ba2 100%)',
    align: 'left',
    items: [
      {
        id: 1,
        title: 'Quantum Photonic Interconnect & Processor',
        subtitle:
          'Integrated photonic hardware for quantum information and coherent classical signal processing.',
        description: [
          'We design and fabricate silicon photonic chips that do two things extremely well:',
          '- Route and multiplex quantum and classical light using high-Q photonic crystal nanocavities (PCNs), rings, and wavelength MUX/DEMUX structures.',
          '- Implement programmable interferometer meshes that act as a configurable linear-optical processor for quantum and photonic ML experiments.',
          'Together, these chips form the interconnect and processing layer for quantum systems: QKD nodes, photonic quantum processors, quantum repeaters and hybrid quantum–classical links.',
        ].join('\n\n'),
        image: photonicsAnimation,
        imageAlt: 'Quantum Computing Visualization',
        category: 'Photonic Hardware',
      },
      {
        id: 2,
        title: 'AI-Driven Photonic Design & Foundry Integration Studio',
        subtitle:
          'AI-designed PICs for real-world applications, made manufacturable.',
        description:
          'Beyond individual products, we operate an AI-driven photonic design studio focused on quantum-enabling PIC components in silicon and SiC. We work with Indian and global partners to co-design, optimise and tape-out custom photonic building blocks.',
        image: interconnectAnimation,
        imageAlt: 'Photonic Crystal Cavity Animation',
        category: 'Photonic Platform',
      },
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    summary:
      'Harnessing the power of artificial intelligence to solve complex problems and drive innovation. Our AI research division develops cutting-edge machine learning models and intelligent systems that transform data into actionable insights across industries.',
    summaryColor: 'gray.400',
    accentColor: '#f093fb',
    accentGradient: 'linear(135deg, #f093fb 0%, #f5576c 100%)',
    modalGradient: 'linear(135deg, #f093fb 0%, #f5576c 100%)',
    align: 'right',
    items: [
      {
        id: 1,
        title: 'AI Multi-Agent Orchestration Platform',
        subtitle:
          'From chaotic agents to coordinated intelligence across your stack.',
        category: 'AI Platforms',
        description: [
          'Our AI multi-agent orchestration platform turns scattered experiments into a coherent, production-ready intelligence layer that spans your entire organization.',
          '',
          '- Coordinate specialized agents for research, data analysis, code generation, simulation, and reporting – all within a single, governed environment.',
          '- Plug into your existing tools, APIs, and data sources so agents can act with context and traceability rather than in isolation.',
          '- Design reusable workflows and playbooks that allow non-technical teams to safely trigger complex, multi-step AI processes.',
          '- Monitor agent behavior, interventions, and outcomes with observability features that make AI-driven decisions auditable and explainable.',
          '',
          'Whether you are automating R&D workflows, augmenting engineering teams, or building AI-first products, the platform acts as the coordination fabric between people, models, and systems.',
        ].join('\n'),
        image: aiAnimation,
        imageAlt: 'AI orchestration visualization',
      },
    ],
  },
  {
    id: 'life-science',
    title: 'Life Science',
    summary:
      'Accelerating the future of medicine with our premier In-silico Biologics Design platform. We harness the power of advanced computational modeling and artificial intelligence to engineer next-generation biologics with superior efficacy and developability.',
    summaryColor: 'gray.300',
    accentColor: '#5fac61ff',
    accentGradient: 'linear(135deg, #5fac61ff 0%, #38613aff 100%)',
    modalGradient: 'linear(135deg, #4CAF50 0%, #2E7D32 100%)',
    align: 'left',
    items: [
      {
        id: 1,
        title: 'In-silico Biologics Platform',
        subtitle: 'Precision Engineering at Molecular Scale',
        description:
          'Our proprietary platform revolutionizes the development of biologics by moving the design process into the digital realm. We utilize high-fidelity simulations and machine learning to predict protein structure, function, and developability, enabling the creation of optimized therapeutic candidates faster and more efficiently than traditional methods.',
        image: lifeScienceAnimation,
        imageAlt: 'In-silico Biologics Design Visualization',
        category: 'Computational Biology',
      },
    ],
  },
]
