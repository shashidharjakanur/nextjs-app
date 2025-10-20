"use client";
import { useEffect, useState } from "react";
import styles from "./cart.module.css";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("cart");
    setCart(raw ? JSON.parse(raw) : []);
  }, []);

  function removeItem(id) {
    const updated = cart.filter((c) => c.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  }

  function submitContact(e) {
    e.preventDefault();
    // In a real app we'd send this to a backend. For now just clear.
    setSent(true);
  }

  if (!cart || cart.length === 0)
    return <div style={{padding:16}}>Your cart is empty. Add properties from Home.</div>;

  return (
    <div style={{maxWidth:900,margin:'0 auto',padding:16}}>
      <h1>Cart</h1>
      <div className={styles.list}>
        {cart.map((p) => (
          <div key={p.id} className={styles.item}>
            <img src={p.images?.[0] || '/placeholder.png'} alt="" />
            <div>
              <h3>{p.title}</h3>
              <p>{p.city} • {p.size} • ₹{p.price}</p>
              <button onClick={() => removeItem(p.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <section style={{marginTop:20}}>
        <h2>Contact Owner / Executive</h2>
        {!sent ? (
          <form className={styles.form} onSubmit={submitContact}>
            <label>Name<input required value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/></label>
            <label>Email<input type="email" required value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/></label>
            <label>Phone<input required value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})}/></label>
            <label>Message<textarea value={form.message} onChange={(e)=>setForm({...form,message:e.target.value})}></textarea></label>
            <button type="submit">Contact</button>
          </form>
        ) : (
          <p>Request submitted — we will contact you soon (mock).</p>
        )}
      </section>
    </div>
  );
}
