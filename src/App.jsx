import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landingpage from './components/Landingpage'
import Marquee from './components/Marquee'
import About from './components/About'
import Featured from './components/Featured'
import Cards from './components/Cards'
import Footer from './components/Footer'
import LocomotiveScroll from 'locomotive-scroll';
import Leaderboard from './pages/Leaderboard';
import Projects from './pages/Projects';
import SubmitPr from './pages/SubmitPr';
import GitHubLogin from './pages/GithubLogin';
import ProfilePage from './pages/ProfilePage';

const App = () => {
  const locomotiveScroll = new LocomotiveScroll();
  return (
    // h-screen -- 100vh
    <div className='w-full min-h-screen text-white bg-black'>
      <Navbar />
      <Routes>
        <Route path='/github-login' element={<GitHubLogin />} />
        <Route path="/" element={
          <>
            <Landingpage />
            <Marquee />
            <About />
            <Featured />
            {/* <Cards /> */}
            <Footer />
          </>
        } />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/submit-pr" element={<SubmitPr />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </div>
  )
}

export default App
