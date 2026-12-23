export type Product = {
  id: string;
  name: string;
  brand: string;
  series: string;
  scale: string;
  price: number;
  status: "DM to confirm";
  image: string;
  description: string;
};

// Starter listings supplied by Top Tiny Garage. Exact variants, condition,
// photographs and availability should be confirmed directly before purchase.
export const products: Product[] = [
  { id: "mclaren-w1", name: "McLaren W1", brand: "Hot Wheels", series: "Ask for details", scale: "Ask for details", price: 279, status: "DM to confirm", image: "", description: "Collectible miniature car. DM Top Tiny Garage to confirm the exact variant, condition and availability." },
  { id: "ferrari-dino", name: "Ferrari Dino", brand: "Hot Wheels", series: "Ask for details", scale: "Ask for details", price: 279, status: "DM to confirm", image: "", description: "Collectible miniature car. DM Top Tiny Garage to confirm the exact variant, condition and availability." },
  { id: "nissan-skyline", name: "Nissan Skyline", brand: "Hot Wheels", series: "Ask for details", scale: "Ask for details", price: 279, status: "DM to confirm", image: "", description: "Collectible miniature car. DM Top Tiny Garage to confirm the exact variant, condition and availability." },
  { id: "lamborghini-countach", name: "Lamborghini Countach", brand: "Welly", series: "Ask for details", scale: "Ask for details", price: 279, status: "DM to confirm", image: "", description: "Collectible miniature car. DM Top Tiny Garage to confirm the exact variant, condition and availability." },
];
