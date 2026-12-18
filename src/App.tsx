import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { CommandPalette } from './components/CommandPalette'
import { HomePage } from './pages/HomePage'
import { TermDetailPage } from './pages/TermDetailPage'
import { AIHubPage } from './pages/AIHubPage'
import { FlashcardsPage } from './pages/FlashcardsPage'
import { TriviaPage } from './pages/TriviaPage'
import { ListsPage } from './pages/ListsPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)

  const openPalette = () => setPaletteOpen(true)
  const closePalette = () => setPaletteOpen(false)

  // Global Cmd+K / Ctrl+K shortcut.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setPaletteOpen(open => !open)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <BrowserRouter>
      <div className="page">
        <Navbar onOpenSearch={openPalette} />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/term/:slug" element={<TermDetailPage />} />
            <Route path="/ai-hub" element={<AIHubPage />} />
            <Route path="/flashcards" element={<FlashcardsPage />} />
            <Route path="/trivia" element={<TriviaPage />} />
            <Route path="/lists" element={<ListsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <CommandPalette open={paletteOpen} onClose={closePalette} />
      </div>
    </BrowserRouter>
  )
}