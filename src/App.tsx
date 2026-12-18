import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { TermDetailPage } from './pages/TermDetailPage'
import { AIHubPage } from './pages/AIHubPage'
import { FlashcardsPage } from './pages/FlashcardsPage'
import { TriviaPage } from './pages/TriviaPage'
import { ListsPage } from './pages/ListsPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/term/:slug" element={<TermDetailPage />} />
        <Route path="/ai-hub" element={<AIHubPage />} />
        <Route path="/flashcards" element={<FlashcardsPage />} />
        <Route path="/trivia" element={<TriviaPage />} />
        <Route path="/lists" element={<ListsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}