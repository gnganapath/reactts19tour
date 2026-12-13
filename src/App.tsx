import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import Profile from './components/Profile'
import LeftSideMenu from './components/LeftSideMenu'
import Home from './components/Home'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter basename="/reactts19tour">
      <section id="center">
        <Header />
       
        <div>
          <h1>Get started - React 19</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code> - Auto reload + Auto deploy workflow- gh-Actions
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count} - onClick
        </button>
        <Profile />
         <nav>
            <Link to="/">Home</Link> |{" "}
            <Link to="/Profile">Profile</Link> |{" "}
            <Link to="/contact">Contact</Link>
          </nav>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <LeftSideMenu />
         <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Profile" element={<Profile />} />
      </Routes>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
      </BrowserRouter>
    </>
  )
}

export default App
