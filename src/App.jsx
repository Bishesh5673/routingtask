import { Routes,Route } from "react-router-dom"
import Signup from "./pages/Signup"
import Contact from "./pages/Contact"
import Home from "./pages/Home"
import Header from "./components/Header"
import PageNotFound from "./pages/PageNotFound"
import About from "./pages/About"
import Register from "./pages/Register"

function App() {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<PageNotFound/>}/>
      </Routes>
    </div>
  )
}

export default App
