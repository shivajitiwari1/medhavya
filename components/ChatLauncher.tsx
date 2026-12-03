'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import ChatTrigger from './ChatTrigger'

const Chatbot = dynamic(() => import('./Chatbot'), { ssr: false })

export default function ChatLauncher() {
  const [activated, setActivated] = useState(false)
  useEffect(() => {
    const activate = () => setActivated(true)
    window.addEventListener('medha:open', activate)
    return () => window.removeEventListener('medha:open', activate)
  }, [])

  return activated ? <Chatbot /> : <ChatTrigger onOpen={() => setActivated(true)} />
}
