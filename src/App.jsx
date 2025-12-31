import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from './Components/Header'
import Footer from './Components/Footer'
import Main from './Components/Main'
import './css/bootstrap.css'
import './css/styles.css'
import './App.css'
import Youtube from './Components/Youtube/Youtube'
import Mac from "./Components/pages/Mac"
import Music from "./Components/pages/Music"
import Tv from "./Components/pages/Tv"
import Iphone from './Components/pages/Iphone'
import Ipad from './Components/pages/Ipad'
import Support from './Components/pages/Support'
import Cart from './Components/pages/Cart'
import Watch from './Components/pages/Watch'
import Search from './Components/pages/Search';
import Four04 from './Components/pages/Four04'
import SharedLayOut from './Components/Layout/SharedLayOut';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<SharedLayOut />}>
          <Route path="/" element={<Main />} />
          <Route path="/youtube" element={<Youtube />} />
          <Route path="/iphone" element={<Iphone />} />
          <Route path="/ipad" element={<Ipad />} />
          <Route path="/tv" element={<Tv />} />
          <Route path="/watch" element={<Watch />} />
          <Route path="/music" element={<Music />} />
          <Route path="/support" element={<Support />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/mac" element={<Mac />} />
          <Route path='/search' element={<Search />} />
        </Route>
        <Route path="*" element={<Four04 />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App