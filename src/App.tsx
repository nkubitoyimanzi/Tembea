import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ExperienceDetails from './pages/ExperienceDetails'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experiences" element={<Home />} />
        <Route path="/experiences/:id" element={<ExperienceDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
