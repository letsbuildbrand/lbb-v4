import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import TestimonialsPage from './components/TestimonialsPage.jsx'
import TeamPage from './components/TeamPage.jsx'
import BriefGenerator from './components/BriefGenerator.jsx'
import LandingV1 from './components/LandingV1.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/landing-v1" element={<LandingV1 />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/teams" element={<TeamPage />} />
        <Route path="/brief-generator" element={<BriefGenerator />} />
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
