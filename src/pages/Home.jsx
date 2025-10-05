export default function Home({ setPage }) {
  return (
    <div>

      {/* Hero / Intro Section */}
      <section className="relative bg-black h-[450px] flex items-center justify-center">
        <div className="p-8 rounded-xl text-center max-w-2xl">
          <h1 className="text-yellow-400 text-4xl md:text-5xl font-extrabold mb-4">
            Discover Exquisite Jewelry for Every Style
          </h1>
          <p className="text-yellow-300 text-lg md:text-xl mb-6">
            Elegant pieces crafted for men, women, and couples to celebrate your unique moments.
          </p>
          <button
            onClick={() => setPage('products')}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded-full transition-all shadow-lg hover:scale-105"
          >
            shop now
          </button>
        </div>
      </section>

    </div>
  )
}
