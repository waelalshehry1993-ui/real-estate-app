import Link from 'next/link';
import styles from './page.module.css';

export default function ServicesPage() {
    return (
        <div className={`container ${styles.container}`}>
            <div className={styles.header}>
                <h1 className={styles.title}>خدماتنا العقارية</h1>
                <p className={styles.subtitle}>
                    نقدم مجموعة شاملة من الخدمات العقارية المصممة لتلبية احتياجاتك، سواء كنت تبحث عن منزل أحلامك، أو ترغب في استثمار عقاري ناجح.
                </p>
            </div>

            <div className={styles.grid}>
                {/* Marketing Service */}
                <div className={styles.card}>
                    <span className={styles.icon}>📢</span>
                    <h2 className={styles.cardTitle}>التسويق العقاري</h2>
                    <p className={styles.cardText}>
                        نستخدم أحدث التقنيات والاستراتيجيات التسويقية لضمان وصول عقارك إلى أكبر شريحة من المشترين المحتملين.
                    </p>
                    <ul className={styles.features}>
                        <li>تصوير احترافي وجولات افتراضية</li>
                        <li>حملات إعلانية مستهدفة</li>
                        <li>إدارة حسابات التواصل الاجتماعي</li>
                        <li>تحليل السوق وتحديد السعر المناسب</li>
                    </ul>
                    <Link href="/contact?service=marketing" className="btn btn-secondary">
                        اطلب الخدمة
                    </Link>
                </div>

                {/* Property Management */}
                <div className={styles.card}>
                    <span className={styles.icon}>🔑</span>
                    <h2 className={styles.cardTitle}>إدارة الأملاك</h2>
                    <p className={styles.cardText}>
                        نتولى عنك كافة أعباء إدارة عقارك، من التأجير والصيانة إلى التحصيل، لتنعم براحة البال وعوائد مستمرة.
                    </p>
                    <ul className={styles.features}>
                        <li>تحصيل الإيجارات ومتابعة المستأجرين</li>
                        <li>صيانة دورية وطارئة</li>
                        <li>عقود إيجار إلكترونية (إيجار)</li>
                        <li>تقارير مالية دورية</li>
                    </ul>
                    <Link href="/contact?service=management" className="btn btn-secondary">
                        اطلب الخدمة
                    </Link>
                </div>

                {/* Real Estate Consultancy */}
                <div className={styles.card}>
                    <span className={styles.icon}>📊</span>
                    <h2 className={styles.cardTitle}>الاستشارات العقارية</h2>
                    <p className={styles.cardText}>
                        فريقنا من الخبراء جاهز لتقديم المشورة السديدة لمساعدتك في اتخاذ قرارات استثمارية مدروسة ومربحة.
                    </p>
                    <ul className={styles.features}>
                        <li>دراسات جدوى للمشاريع</li>
                        <li>تحليل الفرص الاستثمارية</li>
                        <li>استشارات قانونية عقارية</li>
                        <li>تقييم وتثمين العقارات</li>
                    </ul>
                    <Link href="/contact?service=consultancy" className="btn btn-secondary">
                        اطلب الخدمة
                    </Link>
                </div>
            </div>

            <div className={styles.cta}>
                <h2 className={styles.ctaTitle}>هل لديك متطلبات خاصة؟</h2>
                <p className={styles.ctaText}>
                    نحن هنا للاستماع إليك وتصميم حلول مخصصة تناسب احتياجاتك الفريدة. تواصل معنا اليوم لمناقشة كيف يمكننا مساعدتك.
                </p>
                <Link href="/contact" className="btn btn-secondary" style={{ backgroundColor: 'white', color: 'var(--primary)' }}>
                    تواصل معنا الآن
                </Link>
            </div>
        </div>
    );
}
