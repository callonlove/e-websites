import { Routes, Route } from 'react-router-dom'
import { ScrollToTop } from './lib/scrollToTop'
import Layout from './components/Layout'
import Home from './pages/Home'
import ToolPage from './pages/ToolPage'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="audio-to-text" element={<ToolPage slug="audio-to-text" />} />
          <Route path="video-to-text" element={<ToolPage slug="video-to-text" />} />
          <Route path="mp3-to-text" element={<ToolPage slug="mp3-to-text" />} />
          <Route path="meeting-transcript" element={<ToolPage slug="meeting-transcript" />} />
          <Route path="subtitle-generator" element={<ToolPage slug="subtitle-generator" />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="about" element={<About />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
        </Route>
      </Routes>
    </>
  )
}
