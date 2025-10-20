"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./header.module.css";

export default function Header() {
  const pathname = usePathname();
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>SJ Groups</div>
        <nav className={styles.nav}>
          <Link className={pathname === "/" ? styles.active : ""} href="/">Home</Link>
          <Link className={pathname === "/sell" ? styles.active : ""} href="/sell">Sell</Link>
          <Link className={pathname === "/cart" ? styles.active : ""} href="/cart">Cart</Link>
          <Link className={pathname === "/about" ? styles.active : ""} href="/about">About Us</Link>
        </nav>
      </div>
    </header>
  );
}
