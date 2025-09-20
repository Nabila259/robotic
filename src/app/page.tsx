 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-900 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/2 left-4 animate-bounce">
        <a href="#services" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700">
          💼
        </a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-pulse">
        <a href="#contact" className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700">
          📞
        </a>
      </div>

      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <h1 className="text-5xl font-bold mb-4">Grow Your Business With Us</h1>
        <p className="text-lg max-w-2xl mb-6">
          We provide modern solutions to help your business stand out in the digital world.
        </p>
        <a
          href="#services"
          className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition"
        >
          Get Started
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Services</h2>
          <p className="text-gray-600 mb-12">
            We deliver a wide range of professional services to help businesses succeed.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🚀 Marketing</h3>
              <p>Boost your brand presence with digital marketing strategies.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">💻 Web Development</h3>
              <p>Custom websites and apps tailored to your business needs.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📊 Analytics</h3>
              <p>Understand your audience with data-driven insights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-100">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Why Choose Us?</h2>
          <p className="text-gray-700 max-w-2xl mx-auto mb-8">
            We are dedicated to delivering high-quality services that help you grow and succeed in
            your industry.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="p-6 bg-white rounded-xl shadow-md w-64">
              ⭐ <h3 className="font-semibold mt-2">Trusted Expertise</h3>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md w-64">
              ⏱️ <h3 className="font-semibold mt-2">On-Time Delivery</h3>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md w-64">
              🤝 <h3 className="font-semibold mt-2">Customer Support</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="text-gray-600 mb-8">Have questions? Let's work together!</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@yourbusiness.com" className="text-blue-600">info@yourbusiness.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-blue-600">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded-lg w-full"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border p-3 rounded-lg w-full"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="border p-3 rounded-lg w-full"
            ></textarea>
            <button
              type="submit"
              className="bg-blue-600 text-white py-3 px-6 rounded-full hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Your Business. All rights reserved.</p>
        <p>
          📧 info@yourbusiness.com | 📱 +1 234 567 890
        </p>
      </footer>
    </main>
  );
}
