'use client'
import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import io from 'socket.io-client'

let socket

export default function ChatWidget() {
  const [msg, setMsg] = useState('')
  const [history, setHistory] = useState([])
  
  // создаём sessionId один раз
  const [sessionId] = useState(() => uuidv4())

  useEffect(() => {
    socket = io()                     // коннект на тот же origin
    socket.emit('join', sessionId)    // входим в комнату с именем sessionId

    socket.on('new-message', m => {
      // приходят только сообщения этой комнаты
      setHistory(h => [...h, m])
    })

    return () => socket.disconnect()
  }, [sessionId])

  const send = async () => {
    if (!msg) return
    // отправляем вместе с sessionId
    await fetch('/api/chat/send-message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, text: msg })
    })
    setMsg('')
  }

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-white shadow-lg rounded-lg overflow-hidden">
      <div className="h-64 overflow-auto p-3">
        {history.map((m,i) => (
          <div key={i} className={`mb-2 ${m.from==='client' ? 'text-right' : 'text-left'}`}>
            <span
              className={`inline-block p-2 rounded ${
                m.from==='client' ? 'bg-blue-200' : 'bg-gray-200'
              }`}
            >
              {m.text}
            </span>
          </div>
        ))}
      </div>
      <div className="flex border-t">
        <input
          className="flex-1 p-2"
          value={msg}
          onChange={e => setMsg(e.target.value)}
          onKeyDown={e => e.key==='Enter' && send()}
          placeholder="Ваше сообщение..."
        />
        <button className="px-4 bg-blue-600 text-white" onClick={send}>
          Отправить
        </button>
      </div>
    </div>
  )
}
