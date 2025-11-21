'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './layout.module.css';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path ? styles.active : '';

    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <Link href="/" className={styles.logo}>
                    <Image src="/logo.png" alt="مأوى" width={40} height={40} style={{ objectFit: 'contain' }} />
                    <span>مأوى أدمن</span>
                </Link>

                <nav className={styles.nav}>
                    <Link href="/admin" className={`${styles.navLink} ${isActive('/admin')}`}>
                        <span>📊</span>
                        <span>لوحة التحكم</span>
                    </Link>
                    <Link href="/admin/properties" className={`${styles.navLink} ${isActive('/admin/properties')}`}>
                        <span>🏢</span>
                        <span>إدارة العقارات</span>
                    </Link>
                    <Link href="/admin/crm" className={`${styles.navLink} ${isActive('/admin/crm')}`}>
                        <span>👥</span>
                        <span>العملاء (CRM)</span>
                    </Link>
                    <Link href="/" className={styles.navLink} style={{ marginTop: 'auto' }}>
                        <span>⬅️</span>
                        <span>العودة للموقع</span>
                    </Link>
                </nav>
            </aside>

            <main className={styles.main}>
                <header className={styles.header}>
                    <h2 style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>لوحة التحكم</h2>
                    <div className={styles.userProfile}>
                        <span>مرحباً، المدير</span>
                        <div className={styles.avatar}>A</div>
                    </div>
                </header>
                {children}
            </main>
        </div>
    );
}
