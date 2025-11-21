import Link from 'next/link';
import PropertyCard from '@/components/PropertyCard';
import { PROPERTIES } from '@/data/properties';
import styles from './page.module.css';

export default function Home() {
  const featuredProperties = PROPERTIES.filter(p => p.featured).slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>اعثر على منزل أحلامك مع مأوى</h1>
          <p className={styles.heroSubtitle}>نقدم لك أفضل الخيارات العقارية في المملكة بأعلى معايير الجودة والرفاهية</p>

          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="ابحث عن حي، مدينة، أو نوع عقار..."
              className={styles.searchInput}
            />
            <button className="btn btn-primary">بحث</button>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>عقارات مميزة</h2>
          <p className={styles.sectionSubtitle}>اكتشف أحدث العقارات المضافة لدينا</p>
        </div>

        <div className={styles.grid}>
          {featuredProperties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/properties" className="btn btn-secondary">
            عرض جميع العقارات
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.services}>
        <div className={`container ${styles.section}`}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>خدماتنا</h2>
            <p className={styles.sectionSubtitle}>حلول عقارية متكاملة تلبي جميع احتياجاتك</p>
          </div>

          <div className={styles.grid}>
            <div className={styles.serviceCard}>
              <span className={styles.serviceIcon}>🏠</span>
              <h3>بيع وشراء</h3>
              <p>نساعدك في بيع عقارك بأفضل سعر أو شراء منزل أحلامك.</p>
            </div>
            <div className={styles.serviceCard}>
              <span className={styles.serviceIcon}>🔑</span>
              <h3>إدارة أملاك</h3>
              <p>ندير عقارك باحترافية لضمان أعلى عائد وراحة بال.</p>
            </div>
            <div className={styles.serviceCard}>
              <span className={styles.serviceIcon}>📢</span>
              <h3>تسويق عقاري</h3>
              <p>خطط تسويقية مبتكرة للوصول إلى الشريحة المستهدفة.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>هل لديك عقار تود بيعه؟</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>انضم إلينا اليوم واستفد من خدماتنا المميزة في التسويق العقاري</p>
          <Link href="/contact" className="btn btn-secondary" style={{ backgroundColor: 'white', color: 'var(--primary)' }}>
            تواصل معنا الآن
          </Link>
        </div>
      </section>
    </div>
  );
}
