import { useState } from "react";
import { ShoppingBag, Search, Menu, X, ArrowRight, ChevronRight, Star } from "lucide-react";

const collections = [
  {
    name: "Classic",
    tagline: "Timeless silhouettes",
    image: "https://images.unsplash.com/photo-1556306510-31ca015374b0?w=600&h=800&fit=crop&auto=format",
    alt: "Classic black-framed eyeglasses on neutral surface",
  },
  {
    name: "Contemporary",
    tagline: "Modern minimal",
    image: "https://images.unsplash.com/photo-1603578119639-798b8413d8d7?w=600&h=800&fit=crop&auto=format",
    alt: "Contemporary black and brown eyeglasses frames",
  },
  {
    name: "Sun",
    tagline: "Polarized perfection",
    image: "https://images.unsplash.com/photo-1518204928-69aa89a61291?w=600&h=800&fit=crop&auto=format",
    alt: "Woman in red coat wearing fashionable brown sunglasses",
  },
];

const products = [
  {
    name: "The Pemberton",
    material: "Tortoise acetate",
    price: 285,
    image: "https://images.unsplash.com/photo-1483412468200-72182dbbc544?w=500&h=380&fit=crop&auto=format",
    alt: "The Pemberton tortoise acetate eyeglasses",
  },
  {
    name: "The Marlowe",
    material: "Matte black",
    price: 265,
    image: "https://images.unsplash.com/photo-1556306510-31ca015374b0?w=500&h=380&fit=crop&auto=format",
    alt: "The Marlowe matte black eyeglasses",
  },
  {
    name: "The Seville",
    material: "Honey amber",
    price: 295,
    image: "https://images.unsplash.com/photo-1701252374715-b5d8ab0b5f2c?w=500&h=380&fit=crop&auto=format",
    alt: "The Seville honey amber eyeglasses on table",
  },
  {
    name: "The Ashton",
    material: "Brushed gold",
    price: 320,
    image: "https://images.unsplash.com/photo-1646084081219-1090f72a531c?w=500&h=380&fit=crop&auto=format",
    alt: "The Ashton brushed gold eyeglasses on white surface",
  },
];

const testimonials = [
  {
    quote: "Finally, frames that feel as good as they look. I have worn Visel for three years and haven't looked back.",
    name: "Margaux D.",
    location: "Paris",
  },
  {
    quote: "The quality is extraordinary — hand-finished acetate that actually improves with age. Worth every penny.",
    name: "James K.",
    location: "London",
  },
  {
    quote: "I ordered blind and they fit my face perfectly. The virtual try-on gave me total confidence.",
    name: "Sofia R.",
    location: "Milan",
  },
];

const marqueeItems = [
  "Free shipping over $200",
  "Handcrafted frames",
  "30-day returns",
  "2-year warranty",
  "Free shipping over $200",
  "Handcrafted frames",
  "30-day returns",
  "2-year warranty",
];

const displayFont = { fontFamily: "'Playfair Display', Georgia, serif" };

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/92 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <a href="#" style={displayFont} className="text-xl font-semibold tracking-[0.2em] uppercase select-none">
            Visel
          </a>

          <nav className="hidden md:flex items-center gap-9">
            {["Collections", "Frames", "Sunglasses", "About"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs tracking-[0.18em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <button className="hover:text-accent transition-colors duration-200" aria-label="Search">
              <Search size={17} strokeWidth={1.5} />
            </button>
            <button className="hover:text-accent transition-colors duration-200" aria-label="Cart">
              <ShoppingBag size={17} strokeWidth={1.5} />
            </button>
            <button
              className="md:hidden hover:text-accent transition-colors duration-200"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={17} strokeWidth={1.5} /> : <Menu size={17} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border bg-background px-6 py-8 flex flex-col gap-5">
            {["Collections", "Frames", "Sunglasses", "About"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="pt-16 min-h-screen grid grid-cols-1 md:grid-cols-[55fr_45fr]">
        <div className="relative bg-muted overflow-hidden min-h-[62vh] md:min-h-screen">
          <img
            src="https://images.unsplash.com/photo-1524255684952-d7185b509571?w=1200&h=1500&fit=crop&auto=format"
            alt="Elegant woman in editorial fashion setting wearing refined eyeglasses"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-foreground/8" />
          <div className="absolute bottom-8 left-8 bg-background/88 backdrop-blur-sm px-4 py-2.5">
            <p className="text-xs tracking-[0.2em] uppercase font-mono text-muted-foreground">
              Est. 2012 · Atelier Marais, Paris
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center px-8 md:px-14 lg:px-20 py-20 md:py-0">
          <p className="text-xs tracking-[0.3em] uppercase text-accent font-mono mb-6">
            New Collection — 2025
          </p>
          <h1
            style={displayFont}
            className="text-5xl md:text-[3.6rem] lg:text-[4.2rem] font-bold leading-[1.04] mb-7"
          >
            Crafted to<br />See Clearly.
          </h1>
          <p className="text-muted-foreground text-[0.95rem] leading-relaxed max-w-[320px] mb-10">
            Frames shaped by artisans, worn by those who notice the difference. Every pair is an investment in how you meet the world.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button className="bg-primary text-primary-foreground px-8 py-3.5 text-xs tracking-[0.18em] uppercase hover:opacity-80 transition-opacity duration-200">
              Shop Frames
            </button>
            <a href="#" className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase hover:text-accent transition-colors duration-200">
              Our Story <ArrowRight size={13} strokeWidth={1.5} />
            </a>
          </div>

          <div className="mt-16 pt-8 border-t border-border grid grid-cols-3 gap-4">
            {[["2,400+", "Frames sold"], ["48", "Countries shipped"], ["12yr", "In craft"]].map(([n, l]) => (
              <div key={l}>
                <div style={displayFont} className="text-2xl font-semibold">{n}</div>
                <div className="text-[11px] text-muted-foreground tracking-wide mt-1 font-mono">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee strip */}
      <div className="bg-primary text-primary-foreground py-3 overflow-hidden select-none">
        <div
          className="flex w-max"
          style={{ animation: "marquee 28s linear infinite" }}
        >
          {[0, 1].map((rep) => (
            <div key={rep} className="flex shrink-0">
              {marqueeItems.map((item, i) => (
                <span key={`${rep}-${i}`} className="text-[10px] tracking-[0.28em] uppercase font-mono px-8 opacity-80">
                  {item} &nbsp;·
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Collections */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-accent font-mono mb-3">Collections</p>
            <h2 style={displayFont} className="text-4xl md:text-5xl font-bold">Shop by style</h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-1.5 text-xs tracking-[0.18em] uppercase hover:text-accent transition-colors duration-200">
            View all <ChevronRight size={13} strokeWidth={1.5} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {collections.map((col) => (
            <div key={col.name} className="group relative overflow-hidden cursor-pointer bg-muted">
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={col.image}
                  alt={col.alt}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-foreground/25 group-hover:bg-foreground/35 transition-colors duration-300" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                <div className="text-[10px] tracking-[0.22em] uppercase font-mono opacity-70 mb-1.5">{col.tagline}</div>
                <div style={displayFont} className="text-2xl font-semibold flex items-center gap-3">
                  {col.name}
                  <ArrowRight
                    size={15}
                    strokeWidth={1.5}
                    className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-card py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.3em] uppercase text-accent font-mono mb-3">Most Loved</p>
            <h2 style={displayFont} className="text-4xl md:text-5xl font-bold">Bestsellers</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7">
            {products.map((p) => (
              <div
                key={p.name}
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredProduct(p.name)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                <div className="relative overflow-hidden bg-secondary mb-4">
                  <div className="aspect-[5/4] relative overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.alt}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                    />
                  </div>
                  <button
                    className="absolute bottom-3 left-3 right-3 bg-primary text-primary-foreground py-2.5 text-[10px] tracking-[0.2em] uppercase font-mono transition-all duration-300"
                    style={{
                      opacity: hoveredProduct === p.name ? 1 : 0,
                      transform: hoveredProduct === p.name ? "translateY(0)" : "translateY(6px)",
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
                <p style={displayFont} className="font-semibold text-lg leading-tight">{p.name}</p>
                <p className="text-[11px] text-muted-foreground tracking-wide mt-0.5 mb-1.5 font-mono">{p.material}</p>
                <p className="font-mono text-sm text-accent">${p.price}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <a
              href="#"
              className="inline-flex items-center gap-2 border border-foreground px-8 py-3.5 text-xs tracking-[0.18em] uppercase hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
            >
              View all frames <ArrowRight size={13} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24 grid grid-cols-1 md:grid-cols-[44fr_56fr] gap-10 md:gap-16 items-center">
        <div className="order-2 md:order-1">
          <p className="text-xs tracking-[0.3em] uppercase text-accent font-mono mb-6">Our Story</p>
          <h2 style={displayFont} className="text-4xl md:text-[2.8rem] font-bold leading-[1.08] mb-6">
            Made by hand.<br />Worn for life.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4 text-[0.95rem]">
            In 2012, a small atelier in the Marais began making frames the old way — bent by hand, polished by eye, fitted by feel. We haven&apos;t changed much since.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-9 text-[0.95rem]">
            Every Visel frame begins as raw Italian acetate. It takes forty steps and three artisans to complete a single pair. That&apos;s not inefficiency — that&apos;s intention.
          </p>
          <a href="#" className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase hover:text-accent transition-colors duration-200">
            Read the full story <ArrowRight size={13} strokeWidth={1.5} />
          </a>

          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-10">
            {[["Italian acetate", "Raw material"], ["40 steps", "Per frame"], ["3 artisans", "Per pair"], ["Lifetime", "Repair guarantee"]].map(([n, l]) => (
              <div key={l}>
                <div style={displayFont} className="text-xl font-semibold">{n}</div>
                <div className="text-[11px] text-muted-foreground tracking-wide mt-0.5 font-mono">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="order-1 md:order-2 relative bg-muted overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1514136649217-b627b4b9cfb2?w=800&h=960&fit=crop&auto=format"
            alt="Grayscale editorial portrait of a woman wearing refined eyeglasses"
            className="w-full object-cover"
            style={{ aspectRatio: "4/5" }}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary text-primary-foreground py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.3em] uppercase font-mono mb-3" style={{ opacity: 0.45 }}>
              Reviews
            </p>
            <h2 style={displayFont} className="text-4xl md:text-5xl font-bold">
              From those who wear us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="border border-primary-foreground/12 p-8 hover:border-primary-foreground/30 transition-colors duration-300"
              >
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11} fill="#C9A84C" color="#C9A84C" />
                  ))}
                </div>
                <p style={displayFont} className="text-lg leading-relaxed mb-7 italic text-primary-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-sm text-primary-foreground">{t.name}</p>
                  <p className="text-[10px] tracking-[0.22em] uppercase font-mono mt-0.5" style={{ opacity: 0.45 }}>
                    {t.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press strip */}
      <section className="border-b border-border py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-center text-[10px] tracking-[0.3em] uppercase font-mono text-muted-foreground mb-8">
            As seen in
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {["Vogue", "Monocle", "Harper's Bazaar", "Wallpaper*", "GQ"].map((pub) => (
              <span
                key={pub}
                style={displayFont}
                className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors duration-200 cursor-default"
              >
                {pub}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-28 px-6">
        <div className="max-w-lg mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-accent font-mono mb-4">Stay close</p>
          <h2 style={displayFont} className="text-4xl font-bold mb-4">
            First looks, no filler.
          </h2>
          <p className="text-muted-foreground text-[0.95rem] mb-10 leading-relaxed">
            New arrivals, atelier notes, and seasonal edits — delivered when it matters.
          </p>

          {subscribed ? (
            <p className="text-accent font-mono text-sm tracking-widest">You&apos;re on the list. Welcome.</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-4 py-3.5 bg-card border border-border border-r-0 text-sm outline-none focus:border-foreground transition-colors font-mono placeholder:text-muted-foreground/60"
                required
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-7 py-3.5 text-[10px] tracking-[0.22em] uppercase font-mono hover:opacity-80 transition-opacity duration-200 shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
            <div className="col-span-2 md:col-span-1">
              <div style={displayFont} className="text-xl font-semibold tracking-[0.15em] uppercase mb-4">
                Visel
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[190px]">
                Eyewear for those who see the details.
              </p>
              <div className="flex gap-4 mt-6">
                {["IG", "TK", "PT"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="text-[10px] tracking-[0.15em] font-mono text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {[
              { title: "Shop", links: ["All Frames", "Bestsellers", "New Arrivals", "Sunglasses"] },
              { title: "Company", links: ["Our Story", "Atelier", "Sustainability", "Careers"] },
              { title: "Help", links: ["Sizing Guide", "Returns", "Contact", "FAQ"] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-[10px] tracking-[0.22em] uppercase font-mono text-muted-foreground mb-5">{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-muted-foreground font-mono">© 2025 Visel Optics. All rights reserved.</p>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Cookies"].map((l) => (
                <a key={l} href="#" className="text-[11px] text-muted-foreground font-mono hover:text-foreground transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
