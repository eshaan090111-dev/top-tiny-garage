import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

type Product = {
  id: string;
  name: string;
  brand: string;
  series: string;
  scale: string;
  price_inr: number;
  status: string;
  description: string;
  image_url: string | null;
};

async function getProduct(id: string): Promise<Product | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  const supabase = createClient(url, key);

  const { data, error } = await supabase
    .from("products")
    .select("id,name,brand,series,scale,price_inr,status,description,image_url")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) return null;

  return data as Product;
}

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return { title: "Product not found | Top Tiny Garage" };
  }

  return {
    title: `${product.name} Diecast Car | Top Tiny Garage`,
    description: `${product.name} by ${product.brand} at Top Tiny Garage, Bengaluru. Listed at ₹${product.price_inr}. Enquire on WhatsApp to confirm availability.`,
    alternates: {
      canonical: `/products/${product.id}`,
    },
    openGraph: {
      title: `${product.name} | Top Tiny Garage`,
      description: `Discover the ${product.name} diecast collectible.`,
      type: "website",
      images: product.image_url ? [product.image_url] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) notFound();

  const message = `Hi! I'm interested in the ${product.name} listed at ₹${Number(product.price_inr).toLocaleString("en-IN")} on Top Tiny Garage. Is it available?`;

  const whatsappUrl =
    "https://wa.me/919663911719?text=" + encodeURIComponent(message);

  const baseUrl = "https://" + "top-tiny-garage.vercel.app";
  const productUrl = `${baseUrl}/products/${product.id}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    description: product.description,
    image: product.image_url || undefined,
    url: productUrl,
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: String(product.price_inr),
      seller: {
        "@type": "Organization",
        name: "Top Tiny Garage",
      },
    },
  };

  return (
    <main className="product-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <header className="site-header">
        <Link href="/" className="brand-lockup">
          <span className="brand-name">
            TOP TINY <b>GARAGE</b>
            <small>SMALL CARS. BIG DREAMS.</small>
          </span>
        </Link>

        <Link href="/#collection" className="header-cta">
          Back to collection ↗
        </Link>
      </header>

      <section className="product-detail-content">
        <p className="section-kicker">
          TOP TINY GARAGE / COLLECTOR'S CATALOGUE
        </p>

        <div className="product-detail-grid">
          <div className="product-detail-image">
            {product.image_url ? (
              <img src={product.image_url} alt={`${product.name} diecast car by ${product.brand} at Top Tiny Garage`} />
            ) : (
              <div className="product-detail-placeholder">
                <span>YOUR NEXT</span>
                <strong>COLLECTIBLE.</strong>
                <small>PRODUCT PHOTO COMING SOON</small>
              </div>
            )}
          </div>

          <div className="product-detail-info">
            <p className="product-brand">{product.brand}</p>
            <h1>{product.name}</h1>
            <p className="product-detail-price">
              ₹{Number(product.price_inr).toLocaleString("en-IN")}
            </p>

            <p className="product-detail-description">
              {product.description}
            </p>

            <dl className="product-specifications">
              <div>
                <dt>Brand</dt>
                <dd>{product.brand}</dd>
              </div>
              <div>
                <dt>Series</dt>
                <dd>{product.series || "Ask for details"}</dd>
              </div>
              <div>
                <dt>Scale</dt>
                <dd>{product.scale || "Ask for details"}</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>{product.status}</dd>
              </div>
            </dl>

            <a
              className="button-primary product-detail-enquiry"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enquire on WhatsApp ↗
            </a>

            <p className="availability-note">
              Prices and availability can change. Confirm the exact variant,
              condition and availability directly before arranging a purchase.
            </p>
          </div>
        </div>

        <Link href="/#collection" className="product-back-link">
          ← Explore the full collection
        </Link>
      </section>

      <footer className="site-footer">
        <Link href="/" className="footer-brand">
          TOP TINY <b>GARAGE</b>
        </Link>
        <span>SMALL CARS. BIG DREAMS.</span>
        <span>BENGALURU, INDIA</span>
      </footer>
    </main>
  );
}
