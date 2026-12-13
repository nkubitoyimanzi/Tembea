import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ExperienceDetails from './pages/ExperienceDetails'
import Experiences from './pages/Experiences'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/experiences/:id" element={<ExperienceDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
