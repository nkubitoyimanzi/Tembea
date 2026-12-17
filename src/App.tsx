import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ExperienceDetails from './pages/ExperienceDetails'
import Experiences from './pages/Experiences'
import BecomeProvider from './pages/BecomeProvider'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/experiences/:id" element={<ExperienceDetails />} />
        <Route path="/become-provider" element={<BecomeProvider/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
