'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    <Image src="/logo.png" alt="مأوى" width={50} height={50} style={{ objectFit: 'contain' }} />
                    <span style={{ marginRight: '0.5rem', color: 'var(--primary)' }}>مأوى العقارية</span>
                </Link>

                <button
                    className={styles.mobileMenuBtn}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    ☰
                </button>

                <div className={`${styles.navLinks} ${isOpen ? styles.open : ''}`}>
                    <Link href="/" className={styles.navLink} onClick={() => setIsOpen(false)}>الرئيسية</Link>
                    <Link href="/properties" className={styles.navLink} onClick={() => setIsOpen(false)}>العقارات</Link>
                    <Link href="/services" className={styles.navLink} onClick={() => setIsOpen(false)}>خدماتنا</Link>
                    <Link href="/contact" className={styles.navLink} onClick={() => setIsOpen(false)}>اتصل بنا</Link>
                    <Link href="/admin" className={`btn btn-primary ${styles.adminBtn}`} onClick={() => setIsOpen(false)}>
                        لوحة التحكم
                    </Link>
                </div>
            </div>
        </nav>
    );
}
