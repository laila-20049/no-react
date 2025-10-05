import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar setPage={setPage} />
      <main className="flex-1 p-4">
        {page === 'home' && <Home />}
        {page === 'products' && <Products />}
        {page === 'about' && <About />}
        {page === 'contact' && <Contact />}
      </main>
      <Footer />
    </div>
  )
}

export default App
