import Link from 'next/link';
import { Property } from '@/data/properties';
import styles from './PropertyCard.module.css';

export default function PropertyCard({ property }: { property: Property }) {
    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                {/* Placeholder for image if not provided */}
                <div className={styles.image} style={{ background: property.imageUrl ? `url(${property.imageUrl}) center/cover` : '#cbd5e1' }} />
                <span className={styles.badge}>
                    {property.type === 'sale' ? 'للبيع' : 'للإيجار'}
                </span>
            </div>

            <div className={styles.content}>
                <div className={styles.price}>{property.price} ريال</div>
                <h3 className={styles.title}>{property.title}</h3>
                <div className={styles.location}>
                    <span>📍</span> {property.location}
                </div>

                <div className={styles.specs}>
                    <div className={styles.specItem}>
                        <span>🛏️</span> {property.beds} غرف
                    </div>
                    <div className={styles.specItem}>
                        <span>🚿</span> {property.baths} دورات مياه
                    </div>
                    <div className={styles.specItem}>
                        <span>📏</span> {property.area} م²
                    </div>
                </div>

                <Link href={`/properties/${property.id}`} className="btn btn-secondary" style={{ width: '100%' }}>
                    التفاصيل
                </Link>
            </div>
        </div>
    );
}
