"use client";
import Link from "next/link";
import styles from "./property.module.css";

export default function PropertyCard({ property, onAddToCart, onDelete }) {
  return (
    <article className={styles.card}>
      <img src={property.images?.[0] || '/placeholder.png'} alt={property.title || 'property'} />
      <div className={styles.body}>
        <h3>{property.title || property.city || 'Property'}</h3>
        <p className={styles.meta}>{property.city} • {property.size} • ₹{property.price}</p>
        <div className={styles.actions}>
          <Link href={`/property/${property.id}`} className={styles.view}>View</Link>
          <button onClick={() => onAddToCart(property)} className={styles.add}>Add to cart</button>
          <button onClick={() => { if (confirm('Delete this listing?')) onDelete?.(property.id); }} className={styles.delete}>Delete</button>
        </div>
      </div>
    </article>
  );
}
