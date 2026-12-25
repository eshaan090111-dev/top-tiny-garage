export const dynamic = "force-dynamic";

import Link from "next/link";
import { products as fallbackProducts } from "@/lib/products";
import { createClient } from "@supabase/supabase-js";

const whatsappCommunity = "https://chat.whatsapp.com/JrbXi85orpZBtzBeiIQvW4";
const whatsappSeller = "919663911719";
function productEnquiryUrl(product: { name: string; price: number }) {
  const message = `Hi! I'm interested in the ${product.name} listed at ₹${Number(product.price).toLocaleString("en-IN")} on Top Tiny Garage. Is it available?`;
  return `https://wa.me/${whatsappSeller}?text=${encodeURIComponent(message)}`;
}

async function getProducts() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && key && !url.includes("YOUR_PROJECT")) {
    const client = createClient(url, key);
    const { data, error } = await client
      .from("products")
      .select("id,name,brand,series,scale,price_inr,status,description,image_url")
      .order("created_at", { ascending: false });
    if (!error && data) {
      return data.map((p) => ({
        id: p.id,
        name: p.name,
        brand: p.brand,
        series: p.series,
        scale: p.scale,
        price: p.price_inr,
        status: p.status,
        description: p.description,
        image: p.image_url || "",
      }));
    }
  }
  return fallbackProducts;
}

export default async function Home() {
  const products = await getProducts();
  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        A LITTLE GARAGE FOR BIG-TIME CAR PEOPLE
        <span className="announcement-city">BENGALURU · INDIA</span>
      </div>

      <header className="site-header">
        <Link href="/" className="brand-lockup" aria-label="Top Tiny Garage home">
          <img className="site-logo" src="/top-tiny-garage-logo.png" alt="Top Tiny Garage" />
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#collection">Collection</a>
          <a href="#inside-garage">The garage</a>
          <a href="#story">Our story</a>
        </nav>
        <a className="header-cta" href={whatsappCommunity} target="_blank" rel="noreferrer">
          Join the community <span>↗</span>
        </a>
      </header>

      <section className="hero hero-real">
        <div className="hero-copy">
          <p className="section-kicker"><span>01</span> THE DIECAST DESTINATION</p>
          <h1>SMALL CARS.<br /><em>BIG</em> <span>ENERGY.</span></h1>
          <p className="hero-description">
            Real automotive legends. Pocket-sized icons. A growing garage for collectors, curious minds and everyone who loves the details.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#collection">
              Explore the collection <span>→</span>
            </a>
            <a className="text-link"
              href={productEnquiryUrl({ name: "a car from the collection", price: 0 })}
              target="_blank" rel="noopener noreferrer">
              Ask Manish a question <span>↗</span>
            </a>
          </div>
          <div className="hero-footnote"><span className="mini-line" /> COLLECT WHAT MOVES YOU.</div>
          <div className="hero-trust-row">
            <span><b>01</b> CURATED DIECAST</span>
            <span><b>02</b> DIRECT WHATSAPP ENQUIRY</span>
            <span><b>03</b> BENGALURU BASED</span>
          </div>
        </div>

        <div className="hero-real-visual" aria-label="Top Tiny Garage miniature car showroom">
          <img src="/showroom-hero.png"
            className="hero-real-image"
            alt="Red miniature supercar in an illuminated collector's garage" />
          <div className="hero-real-overlay" />
          <div className="hero-real-stamp"><span>TTG / 001</span> THE COLLECTOR'S GARAGE</div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true"><div>FIND YOUR NEXT FAVOURITE <b>✳</b> DISCOVER · COLLECT · REPEAT <b>✳</b> SMALL CARS. BIG DREAMS. <b>✳</b> FIND YOUR NEXT FAVOURITE <b>✳</b> DISCOVER · COLLECT · REPEAT <b>✳</b></div></div>

      <section id="collection" className="collection-section">
        <div className="section-heading"><div><p className="section-kicker"><span>02</span> HANDPICKED FOR THE GARAGE</p><h2>THE <em>LINE-UP.</em></h2><p className="section-subtitle">Miniature machines with maximum character.</p></div><div className="collection-count"><strong>{String(products.length).padStart(2, "0")}</strong><span>MODELS<br />IN THE GARAGE</span></div></div>
        <div className="product-grid">
          {products.map((p, index) => (
            <article className="product-card" key={p.id}>
              <div className="product-visual">
                <span className="product-index">TTG / {String(index + 1).padStart(2, "0")}</span>
                <span className="product-status">{p.status}</span>
                <Link href={`/products/${p.id}`} className="product-image-link" aria-label={`View ${p.name} details`}>
                  {p.image ? <img src={p.image} alt={`${p.name} diecast car by ${p.brand} at Top Tiny Garage`} /> : <div className="photo-placeholder"><span>YOUR NEXT<br /><b>COLLECTIBLE.</b></span><small>PRODUCT PHOTO COMING SOON</small></div>}
                </Link>
                <span className="visual-corner">↗</span>
              </div>
              <div className="product-info"><div className="product-brand">{p.brand} <span> / {p.series || "COLLECTIBLE MODEL"}</span></div><div className="product-title-row"><h3><Link href={`/products/${p.id}`}>{p.name}</Link></h3><strong>₹{Number(p.price).toLocaleString("en-IN")}</strong></div><p className="product-description">{p.description}</p><a className="product-link" href={productEnquiryUrl(p)} target="_blank" rel="noopener noreferrer"><span className="product-link-label">ASK MANISH ABOUT THIS CAR</span><span className="product-link-arrow">↗</span></a></div>
            </article>
          ))}
        </div>
        <p className="availability-note">Prices and availability can change. Confirm the exact variant, condition and availability before arranging a purchase.</p>
      </section>

      <section id="inside-garage" className="garage-section"><div className="garage-number">03 / BEYOND THE BLISTER</div><div className="garage-content"><p className="section-kicker">MORE THAN JUST A MODEL</p><h2>IT'S ABOUT THE<br /><em>DETAIL.</em></h2><p>From iconic castings to the stories behind the badges, there's always something new to discover. We're building a space where collectors can share knowledge, find new favourites and enjoy the world of diecast.</p><a className="button-light" href={whatsappCommunity} target="_blank" rel="noreferrer">Come hang with collectors <span>↗</span></a></div><div className="garage-side-note">01 — DISCOVER<br />02 — COLLECT<br />03 — CONNECT</div></section>

      <section id="story" className="story-section"><div className="story-mark">TTG<span>®</span></div><div className="story-copy"><p className="section-kicker"><span>04</span> THE STORY</p><h2>BUILT ON A<br />LOVE FOR <em>CARS.</em></h2><p>Started by Manish, a young car enthusiast from Bengaluru, Top Tiny Garage began with a simple idea: share the excitement of miniature cars and make the collecting world more welcoming. Today, it's growing into a place for diecast discovery, knowledge and community.</p><div className="story-signoff">SMALL CARS. BIG DREAMS. <span>— TOP TINY GARAGE</span></div></div></section>

      <section className="community-band"><div><p className="section-kicker">YOUR PEOPLE. YOUR PASSION.</p><h2>THE GARAGE IS<br /><em>BETTER TOGETHER.</em></h2></div><a className="button-primary" href={whatsappCommunity} target="_blank" rel="noreferrer">Join our WhatsApp community <span>↗</span></a></section>

      <footer className="site-footer"><Link href="/" className="footer-brand"><img className="footer-logo" src="/top-tiny-garage-logo.png" alt="Top Tiny Garage" /></Link><span>SMALL CARS. BIG DREAMS.</span><span>© {new Date().getFullYear()} TOP TINY GARAGE · BENGALURU, INDIA</span></footer>
    </main>
  );
}
