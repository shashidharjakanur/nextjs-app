"use client";
import { useEffect, useState } from "react";
import PropertyCard from "./PropertyCard";
import styles from "./list.module.css";

export default function PropertyList({ onAddToCart }) {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem("listings");
    if (raw) {
      try {
        setListings(JSON.parse(raw));
      } catch (e) {
        setListings([]);
      }
    }
  }, []);

  function removeListing(id){
    const updated = listings.filter(l=>l.id !== id);
    setListings(updated);
    localStorage.setItem('listings', JSON.stringify(updated));
  }

  if (!listings || listings.length === 0) return <div>No properties listed yet.</div>;

  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <div>{listings.length} properties</div>
      </div>
      <div className={styles.grid}>
        {listings.map((p) => (
          <PropertyCard key={p.id} property={p} onAddToCart={onAddToCart} onDelete={removeListing} />
        ))}
      </div>
    </div>
  );
}
