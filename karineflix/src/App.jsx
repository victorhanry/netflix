
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom'
import ProfileSelect from './pages/ProfileSelect'
import Loading from './pages/Loading'
import Home from './pages/Home'
import './styles.css'
import ProfileContext from "./ProfileContext";

function App() {
  const [profileImage, setProfileImage] = useState(null);

  return (
    <BrowserRouter>
      <ProfileContext.Provider value={{ profileImage, setProfileImage }}>
        <Routes>
          <Route path="/" element={<ProfileSelect />} />
          <Route path="/loading" element={<Loading />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </ProfileContext.Provider>
    </BrowserRouter>
  )
}

export default App
