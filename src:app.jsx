import { useState } from "react";
import { motion } from "framer-motion";

// ======= App Component =======
export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-neutral-800 selection:text-white">
      <Navbar />
      <Hero />
      <SloganBanner />
      <USPStrip />
      <ProductGrid />
      <TechSection />
      <TechStoryTimeline />
      <FeedbackSection />
      <VideoGallery />
      <CTASection />
      <ManualStandPage />
      <SiteFooter />
    </div>
  );
}

// ======= Navbar =======
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-black/80 border-b border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="group inline-flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-white/20 ring-1 ring-inset ring-neutral-800 shadow" />
            <span className="text-lg font-black tracking-wider">NAILED IT</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest">
            <a href="#products" className="hover:text-neutral-200">Products</a>
            <a href="#tech" className="hover:text-neutral-200">Tech</a>
            <a href="#videos" className="hover:text-neutral-200">Videos</a>
            <a href="#contact" className="hover:text-neutral-200">Contact</a>
            <a href="#shop" className="border border-white/30 px-4 py-1 rounded hover:bg-white hover:text-black transition">Shop</a>
          </nav>
          <button aria-label="Toggle Menu" onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-xl hover:bg-neutral-900">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-white"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-neutral-800">
          <div className="px-4 py-4 flex flex-col gap-4 text-sm uppercase tracking-widest">
            <a href="#products" className="hover:text-neutral-200">Products</a>
            <a href="#tech" className="hover:text-neutral-200">Tech</a>
            <a href="#videos" className="hover:text-neutral-200">Videos</a>
            <a href="#contact" className="hover:text-neutral-200">Contact</a>
            <a href="#shop" className="border border-white/30 px-4 py-1 rounded w-fit hover:bg-white hover:text-black transition">Shop</a>
          </div>
        </div>
      )}
    </header>
  );
}

// ======= Hero =======
function Hero() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      <video className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline>
        <source src="/assets/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/0" />
      <div className="relative z-10 h-full">
        <div className="mx-auto flex h-full max-w-7xl items-end px-4 pb-24 sm:px-6 lg:px-8">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight text-white">
              Bike Accessories That <span className="font-extrabold">Send It</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-4 max-w-xl text-neutral-400">
              Designed by riders. For riders.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-8 flex items-center gap-4">
              <a href="#shop" className="border border-white/30 px-4 py-1 rounded hover:bg-white hover:text-black transition">Shop Now</a>
              <a href="#products" className="border border-white/30 px-4 py-1 rounded hover:bg-white hover:text-black transition">Explore</a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ======= SloganBanner =======
function SloganBanner() {
  return (
    <section className="py-16 text-center">
      <h2 className="text-3xl font-extrabold text-white tracking-tight">Designed by Riders. For Riders.</h2>
      <p className="mt-4 text-lg text-neutral-400">Our mission is to create bike accessories that push the limits, inspire riders everywhere, and deliver professional-grade performance.</p>
    </section>
  );
}

// ======= USPStrip =======
function USPStrip() {
  const usps = [
    { title: 'Durable', desc: 'Built to last with high-quality materials that can withstand any terrain, extreme conditions, and long-term wear.' },
    { title: 'Portable', desc: 'Compact and lightweight design allows easy transport and storage. Perfect for travel or garage setups.' },
    { title: 'Rider-Tested', desc: 'Every product is rigorously tested by riders to ensure real-world reliability.' },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-3 gap-8">
        {usps.map((usp, idx) => (
          <div key={idx} className="text-center">
            <h3 className="text-xl font-bold text-white mb-2">{usp.title}</h3>
            <p className="text-neutral-400">{usp.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ======= ProductGrid =======
function ProductGrid() {
  const products = [
    { name: 'Manual Stand', img: '/assets/manual-stand.jpg', link: '#manual' },
    { name: 'Handlebar Grips', img: '/assets/grips.jpg', link: '#grips' },
    { name: 'Pedal Straps', img: '/assets/pedals.jpg', link: '#pedals' },
  ];

  return (
    <section id="products" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-extrabold tracking-tight text-white mb-12">Our Products</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {products.map((product, idx) => (
          <a key={idx} href={product.link} className="group block rounded-2xl overflow-hidden border border-neutral-800 hover:border-white transition">
            <img src={product.img} alt={product.name} className="w-full h-64 object-cover group-hover:scale-105 transition-transform" />
            <div className="p-4 bg-neutral-900">
              <h3 className="text-lg font-bold text-white">{product.name}</h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

// ======= TechSection =======
function TechSection() {
  const techItems = [
    { title: 'High Durability', desc: 'Materials tested for extreme conditions.' },
    { title: 'Precision Engineering', desc: 'Designed for maximum performance.' },
    { title: 'Easy Assembly', desc: 'Quick setup and minimal tools required.' },
  ];

  return (
    <section id="tech" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-extrabold tracking-tight text-white mb-12">Tech Highlights</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {techItems.map((item, idx) => (
          <div key={idx} className="text-center border border-neutral-800 rounded-2xl p-6 hover:border-white transition">
            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
            <p className="text-neutral-400">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ======= TechStoryTimeline =======
function TechStoryTimeline() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <h2 className="text-3xl font-extrabold text-white mb-6">Tech Story Timeline</h2>
      <p className="text-neutral-400">Detailed timeline and history of the development of our products with images and prototypes.</p>
    </section>
  );
}

// ======= FeedbackSection =======
function FeedbackSection() {
  const feedbacks = [
    { name: 'Rider 1', comment: 'This stand is amazing!' },
    { name: 'Rider 2', comment: 'Very durable and easy to use.' },
    { name: 'Rider 3', comment: 'Compact and portable, perfect for travel.' },
    { name: 'Rider 4', comment: 'Highly recommend to all riders.' },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-extrabold tracking-tight text-white mb-12 text-center">Rider Feedback</h2>
      <div className="grid grid-cols-2 gap-8">
        <div className="col-span-2 text-center border border-neutral-800 rounded-2xl p-6">
          <p className="text-neutral-400 italic">"{feedbacks[0].comment}"</p>
          <h4 className="text-white font-bold mt-2">- {feedbacks[0].name}</h4>
        </div>
        <div className="text-center border border-neutral-800 rounded-2xl p-6">
          <p className="text-neutral-400 italic">"{feedbacks[1].comment}"</p>
          <h4 className="text-white font-bold mt-2">- {feedbacks[1].name}</h4>
        </div>
        <div className="text-center border border-neutral-800 rounded-2xl p-6">
          <p className="text-neutral-400 italic">"{feedbacks[2].comment}"</p>
          <h4 className="text-white font-bold mt-2">- {feedbacks[2].name}</h4>
        </div>
        <div className="col-span-2 text-center border border-neutral-800 rounded-2xl p-6">
          <p className="text-neutral-400 italic">"{feedbacks[3].comment}"</p>
          <h4 className="text-white font-bold mt-2">- {feedbacks[3].name}</h4>
        </div>
      </div>
    </section>
  );
}

// ======= VideoGallery =======
function VideoGallery() {
  return (
    <section id="videos" className="mx-auto max-w-7xl px-4 py-20">
      <h2 className="text-3xl font-extrabold text-white mb-6">Video Gallery</h2>
      <p className="text-neutral-400">Videos showcasing our products in action and real-world use.</p>
    </section>
  );
}

// ======= CTASection =======
function CTASection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 text-center">
      <h2 className="text-3xl font-extrabold text-white mb-4">Join the Riders’ Community</h2>
      <p className="text-neutral-400 mb-6">Sign up to get updates on new products and exclusive content.</p>
      <a href="#contact" className="border border-white/30 px-4 py-2 rounded hover:bg-white hover:text-black transition">Contact Us</a>
    </section>
  );
}

// ======= ManualStandPage =======
function ManualStandPage() {
  return (
    <section id="manual" className="mx-auto max-w-7xl px-4 py-20">
      <h2 className="text-3xl font-extrabold text-white mb-6">Manual Stand</h2>
      <p className="text-neutral-400">Full details of our manual bike stand, including design, prototypes, and usage instructions.</p>
    </section>
  );
}

// ======= SiteFooter =======
function SiteFooter() {
  return (
    <footer className="bg-black px-4 py-12 text-neutral-400">
      <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold mb-2">Contact</h3>
          <p>07435 606880</p>
          <p>Email: info@nailedit.com</p>
        </div>
        <div>
          <h3 className="font-bold mb-2">Location</h3>
          <p>Derbyshire, DE73 7HW</p>
        </div>
        <div>
          <h3 className="font-bold mb-2">Links</h3>
          <ul>
            <li><a href="#products" className="hover:text-white">Products</a></li>
            <li><a href="#tech" className="hover:text-white">Tech</a></li>
            <li><a href="#videos" className="hover:text-white">Videos</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
