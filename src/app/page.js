"use client";
import PropertyList from "./components/PropertyList";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  function handleAddToCart(property) {
    const raw = localStorage.getItem("cart");
    const arr = raw ? JSON.parse(raw) : [];
    // avoid duplicates
    if (!arr.find((p) => p.id === property.id)) arr.push(property);
    localStorage.setItem("cart", JSON.stringify(arr));
    // go to cart
    router.push('/cart');
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 16 }}>
      <section style={{marginTop:12}}>
        <h1>Welcome to SJ Groups</h1>
        <p>Your one-stop place to list, discover and buy properties.</p>
      </section>

      <section style={{marginTop:20}}>
        <h2>Available Properties</h2>
        <PropertyList onAddToCart={handleAddToCart} />
      </section>
    </div>
  );
}
