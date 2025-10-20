"use client";
import { useState } from "react";
import styles from "./sell.module.css";
import { v4 as uuidv4 } from "uuid";

export default function Sell() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    city: "",
    area: "",
    size: "",
    legal: false,
    age: "",
    images: [],
    description: "",
  });
  const [message, setMessage] = useState("");

  function handleFile(e) {
    const files = Array.from(e.target.files || []);
    Promise.all(
      files.map((file) =>
        new Promise((res) => {
          const reader = new FileReader();
          reader.onload = (ev) => res(ev.target.result);
          reader.readAsDataURL(file);
        })
      )
    ).then((dataUrls) => setForm((s) => ({ ...s, images: [...s.images, ...dataUrls] })));
  }

  function saveListing(e) {
    e.preventDefault();
    const id = uuidv4();
    const listing = { ...form, id, price: Number(form.price || 0) };
    const raw = localStorage.getItem("listings");
    const arr = raw ? JSON.parse(raw) : [];
    arr.unshift(listing);
    localStorage.setItem("listings", JSON.stringify(arr));
    setMessage("Listing saved.\nYou can visit Home to see it.");
    setForm({ title: "", price: "", city: "", area: "", size: "", legal: false, age: "", images: [], description: "" });
  }

  return (
    <div className={styles.container}>
      <h1>Sell Property</h1>
      <form onSubmit={saveListing} className={styles.form}>
        <label>Title<input value={form.title} onChange={(e)=>setForm({...form,title:e.target.value})} required/></label>
        <label>Price (INR)<input type="number" value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})} required/></label>
        <label>City<input value={form.city} onChange={(e)=>setForm({...form,city:e.target.value})} required/></label>
        <label>Area<input value={form.area} onChange={(e)=>setForm({...form,area:e.target.value})}/></label>
        <label>Size<input value={form.size} onChange={(e)=>setForm({...form,size:e.target.value})}/></label>
        <label>Age<input value={form.age} onChange={(e)=>setForm({...form,age:e.target.value})}/></label>
        <label>Legal Documents Available<input type="checkbox" checked={form.legal} onChange={(e)=>setForm({...form,legal:e.target.checked})}/></label>
        <label>Images<input type="file" accept="image/*" multiple onChange={handleFile}/></label>
        <label>Description<textarea value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})}></textarea></label>
        <div className={styles.actions}>
          <button type="submit">Save Listing</button>
        </div>
        {message && <p className={styles.message}>{message}</p>}
      </form>
    </div>
  );
}
