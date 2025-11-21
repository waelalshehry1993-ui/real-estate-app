import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContent}`}>
                <div className={styles.column}>
                    <h3>عن مأوى</h3>
                    <p>منصة عقارية رائدة تقدم حلولاً متكاملة للبيع والشراء وإدارة الأملاك، نسعى لتقديم تجربة استثنائية لعملائنا.</p>
                </div>

                <div className={styles.column}>
                    <h3>روابط سريعة</h3>
                    <div className={styles.links}>
                        <Link href="/properties">العقارات</Link>
                        <Link href="/services">خدماتنا</Link>
                        <Link href="/about">من نحن</Link>
                        <Link href="/contact">اتصل بنا</Link>
                    </div>
                </div>

                <div className={styles.column}>
                    <h3>تواصل معنا</h3>
                    <div className={styles.contactInfo}>
                        <div className={styles.contactItem}>
                            <span>📞</span>
                            <span>920000000</span>
                        </div>
                        <div className={styles.contactItem}>
                            <span>📧</span>
                            <span>info@mawa.com</span>
                        </div>
                        <div className={styles.contactItem}>
                            <span>📍</span>
                            <span>الرياض، المملكة العربية السعودية</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.copyright}>
                <div className="container">
                    <p>جميع الحقوق محفوظة © {new Date().getFullYear()} مأوى العقارية</p>
                </div>
            </div>
        </footer>
    );
}
