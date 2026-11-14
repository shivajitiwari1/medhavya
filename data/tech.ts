export interface Technology {
  name: string
  short: string
  group: 'Frontend' | 'Backend' | 'Data' | 'Cloud' | 'AI'
}

export const technologies: Technology[] = [
  { name: 'Next.js', short: 'Nx', group: 'Frontend' },
  { name: 'React', short: 'Re', group: 'Frontend' },
  { name: 'TypeScript', short: 'Ts', group: 'Frontend' },
  { name: 'Tailwind CSS', short: 'Tw', group: 'Frontend' },
  { name: 'Framer Motion', short: 'Fm', group: 'Frontend' },
  { name: 'Node.js', short: 'No', group: 'Backend' },
  { name: 'Python', short: 'Py', group: 'Backend' },
  { name: 'PostgreSQL', short: 'Pg', group: 'Data' },
  { name: 'MongoDB', short: 'Mg', group: 'Data' },
  { name: 'Prisma', short: 'Pr', group: 'Data' },
  { name: 'OpenAI', short: 'AI', group: 'AI' },
  { name: 'LangChain', short: 'Lc', group: 'AI' },
  { name: 'AWS', short: 'Aw', group: 'Cloud' },
  { name: 'Vercel', short: 'Vc', group: 'Cloud' },
  { name: 'Docker', short: 'Dk', group: 'Cloud' },
  { name: 'Redis', short: 'Rd', group: 'Data' },
]
