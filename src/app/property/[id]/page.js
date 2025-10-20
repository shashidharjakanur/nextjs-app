"use client";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PropertyDetail() {
  const params = useParams();
  const router = useRouter();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem('listings');
    const arr = raw ? JSON.parse(raw) : [];
    const found = arr.find((p) => p.id === params.id);
    setProperty(found);
  }, [params.id]);

  function addToCart() {
    const raw = localStorage.getItem('cart');
    const arr = raw ? JSON.parse(raw) : [];
    if (!arr.find((p) => p.id === property.id)) arr.push(property);
    localStorage.setItem('cart', JSON.stringify(arr));
    router.push('/cart');
  }

  function deleteListing(){
    if (!confirm('Delete this listing?')) return;
    const raw = localStorage.getItem('listings');
    const arr = raw ? JSON.parse(raw) : [];
    const updated = arr.filter(l=>l.id !== property.id);
    localStorage.setItem('listings', JSON.stringify(updated));
    router.push('/');
  }

  if (!property) return <div style={{padding:16}}>Property not found.</div>;

  return (
    <div style={{maxWidth:900,margin:'0 auto',padding:16}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
        <div>
          <h1 style={{margin:0}}>{property.title}</h1>
          <p style={{margin:'6px 0',color:'#475569'}}>{property.city} • {property.size} • ₹{property.price}</p>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button onClick={addToCart} style={{background:'#06b6d4',color:'#fff',border:'none',padding:'8px 12px',borderRadius:6}}>Add to cart</button>
          <button onClick={deleteListing} style={{background:'#ef4444',color:'#fff',border:'none',padding:'8px 12px',borderRadius:6}}>Delete</button>
        </div>
      </div>

      <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:12}}>
        {(property.images||[]).map((src,idx)=> (
          <img key={idx} src={src} alt={`Image ${idx+1} of ${property.title}`} style={{width:260,height:160,objectFit:'cover',borderRadius:8}}/>
        ))}
      </div>

      <div style={{marginTop:12,display:'grid',gridTemplateColumns:'1fr',gap:12}}>
        <p>{property.description}</p>
        <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
          <div style={{background:'#f8fafc',padding:12,borderRadius:8}}>Area: {property.area}</div>
          <div style={{background:'#f8fafc',padding:12,borderRadius:8}}>Age: {property.age}</div>
          <div style={{background:'#f8fafc',padding:12,borderRadius:8}}>Legal Docs: {property.legal? 'Yes' : 'No'}</div>
        </div>
      </div>
    </div>
  );
}
