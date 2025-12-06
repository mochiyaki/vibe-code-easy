import { useState, useEffect } from 'react'
import Message from './components/Message'
import InputArea from './components/InputArea'
import { sendPromptToModel } from './utils/api'

function App() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldBeDark = savedTheme === 'dark' || (!savedTheme && prefersDark)

    setIsDark(shouldBeDark)
    document.documentElement.classList.toggle('dark', shouldBeDark)
  }, [])

  const toggleDarkMode = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    document.documentElement.classList.toggle('dark', newIsDark)
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light')
  }

  const handleSendMessage = async (prompt) => {
    const userMessage = { role: 'user', content: prompt }
    setMessages(prev => [...prev, userMessage])
    setLoading(true)

    try {
      const response = await sendPromptToModel(prompt)
      const assistantMessage = { role: 'assistant', content: response }
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error:', error)
      const errorMessage = { role: 'assistant', content: 'Sorry, there was an error processing your request.' }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800 text-white shadow-lg p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Vibe Code Agent</h1>
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg bg-blue-500 dark:bg-gray-700 hover:bg-blue-400 dark:hover:bg-gray-600 transition-colors"
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </header>
      <div className="flex-1 overflow-y-auto p-4 flex flex-col space-y-4 max-w-4xl mx-auto">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <Message message={msg} />
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="max-w-3xl p-4 rounded-r-lg rounded-t-lg shadow-md bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
              <div className="animate-pulse">Generating code...</div>
            </div>
          </div>
        )}
      </div>
      <InputArea onSendMessage={handleSendMessage} />
    </div>
  )
}

export default App
