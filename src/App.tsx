import { useEffect, useState } from 'react'
import { Link, Route, Routes, useMatch } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import ManageSportlased from './pages/ManageSportlased'
import LisaTulemused from './pages/LisaTulemused'
import AlaPage from './pages/AlaPage'
import type { Spordiala } from './models/Spordiala'

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const match = useMatch(to);
  return (
    <Link to={to} className={match ? "active" : ""}>
      {children}
    </Link>
  );
}

function App() {
  const [spordialad, setSpordialad] = useState<Spordiala[]>([]);

  useEffect(() => {
    fetch("http://localhost:8090/spordialad")
      .then(r => r.json())
      .then(setSpordialad);
  }, []);

  return (
    <>
      <nav>
        <NavLink to="/">Avaleht</NavLink>
        <NavLink to="/manage-sportlased">Halda sportlaseid</NavLink>
        <NavLink to="/add-tulemus">Lisa tulemus</NavLink>
        {spordialad.map(s => (
          <NavLink key={s.id} to={`/ala/${s.id}`}>{s.name}</NavLink>
        ))}
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/manage-sportlased" element={<ManageSportlased />} />
        <Route path="/add-tulemus" element={<LisaTulemused />} />
        <Route path="/ala/:spordialaId" element={<AlaPage />} />
      </Routes>
    </>
  )
}

export default App
