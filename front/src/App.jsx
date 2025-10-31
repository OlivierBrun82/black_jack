import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Form from './components/Form'
import Blackjack from './components/Blackjack'

function App() {

  return (
    <Router>
      <div className="app-container">
        <nav className="navigation">
          <Link to="/" className="nav-link">Formulaire</Link>
          <Link to="/blackjack" className="nav-link">Blackjack</Link>
        </nav>
        
        <Routes>
          <Route path="/" element={<Form />} />
          <Route path="/blackjack" element={<Blackjack />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
