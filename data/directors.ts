import type { StaticImageData } from 'next/image'
import portrait from '@/public/images/leadership/shivaji-tiwari.png'

interface DirectorProfile {
  name: string
  portrait: StaticImageData
  title: string
  bio: string
}

export const directors: DirectorProfile[] = [
  {
    name: 'Shivaji Tiwari',
    portrait,
    title: 'Technical Architect | Full-Stack Lead (React, Node.js, Gen AI)',
    bio: 'Shivaji has more than 15 years of experience building enterprise web platforms and leading engineering teams. His work spans software architecture, API development and cloud delivery. He also builds generative AI applications, including retrieval-augmented systems and AI agent workflows.',
  },
]
