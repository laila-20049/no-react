export default function Contact() {
  return (
    <section className="bg-black text-yellow-400 py-16 px-4">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <h2 className="text-4xl font-extrabold mb-4">Contactez-nous</h2>
        <p className="text-yellow-300 text-lg">
          Remplissez le formulaire et envoyez-nous un message directement sur WhatsApp !
        </p>

        {/* Form */}
        <form
          className="flex flex-col space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const name = e.target.name.value;
            const email = e.target.email.value;
            const message = e.target.message.value;
            const whatsappUrl = `https://wa.me/212XXXXXXXXX?text=Nom:%20${encodeURIComponent(name)}%20Email:%20${encodeURIComponent(email)}%20Message:%20${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Votre Nom"
            className="p-3 rounded bg-gray-900 text-yellow-200 border border-yellow-400"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Votre Email"
            className="p-3 rounded bg-gray-900 text-yellow-200 border border-yellow-400"
            required
          />
          <textarea
            name="message"
            placeholder="Votre Message"
            className="p-3 rounded bg-gray-900 text-yellow-200 border border-yellow-400"
            required
          />
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded-full transition-all shadow-lg hover:scale-105"
          >
            Envoyer sur WhatsApp
          </button>
        </form>

        {/* Social Media Icons */}
        <div className="flex justify-center space-x-6 mt-8 text-yellow-400 text-2xl">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">📘</a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">📸</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">🐦</a>
        </div>

          
      </div>
    </section>
  )
}
