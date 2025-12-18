import { BrowserRouter, Routes, Route} from 'react-router-dom';
import './App.css'
import {Header, MainPage, KaraokePage, MembersPage, Footer} from './Components'
//useEffect, useState on General/Header.jsx

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<><Header title="Nanashi Mumei" /><MainPage /></>} />
        <Route path="/karaoke" element={<><Header title="Moom Karaoke" /><KaraokePage /></>} />
        <Route path="/members" element={<><Header title="Moom n Frens" /><MembersPage /></>} />
      </Routes>
      <Footer />
      </BrowserRouter>
    </>
  );
}

export default App
