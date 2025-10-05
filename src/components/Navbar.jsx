export default function Navbar({ setPage }) {
  return (
    <nav className="bg-black text-white p-4 flex justify-between">
      <div className="font-bold text-lg">Noortomark</div>
      <div className="space-x-4">
        <button onClick={() => setPage('home')} className="hover:text-yellow-400 transition-colors">
          Home
        </button>
        <button onClick={() => setPage('products')} className="hover:text-yellow-400 transition-colors">
          Products
        </button>
        <button onClick={() => setPage('about')} className="hover:text-yellow-400 transition-colors">
          About
        </button>
        <button onClick={() => setPage('contact')} className="hover:text-yellow-400 transition-colors">
          Contact
        </button>
      </div>
    </nav>
  )
}
