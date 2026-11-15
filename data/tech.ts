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
  { name: 'NestJS', short: 'Ne', group: 'Backend' },
  { name: 'Python', short: 'Py', group: 'Backend' },
  { name: 'FastAPI', short: 'Fa', group: 'Backend' },
  { name: 'Laravel', short: 'Lv', group: 'Backend' },
  { name: 'GraphQL', short: 'Gq', group: 'Backend' },
  { name: 'PostgreSQL', short: 'Pg', group: 'Data' },
  { name: 'MongoDB', short: 'Mg', group: 'Data' },
  { name: 'Prisma', short: 'Pr', group: 'Data' },
  { name: 'Redis', short: 'Rd', group: 'Data' },
  { name: 'OpenAI', short: 'AI', group: 'AI' },
  { name: 'LangChain', short: 'Lc', group: 'AI' },
  { name: 'LangGraph', short: 'Lg', group: 'AI' },
  { name: 'RAG', short: 'Rg', group: 'AI' },
  { name: 'AWS Bedrock', short: 'Bd', group: 'AI' },
  { name: 'MCP', short: 'Mc', group: 'AI' },
  { name: 'AWS', short: 'Aw', group: 'Cloud' },
  { name: 'Azure', short: 'Az', group: 'Cloud' },
  { name: 'Vercel', short: 'Vc', group: 'Cloud' },
  { name: 'Docker', short: 'Dk', group: 'Cloud' },
]
