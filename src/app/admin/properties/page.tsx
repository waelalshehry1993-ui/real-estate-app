import { PROPERTIES } from '@/data/properties';
import Link from 'next/link';
import styles from './page.module.css';

export default function AdminPropertiesPage() {
    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>إدارة العقارات</h1>
                <Link href="/admin/properties/add" className="btn btn-primary">
                    + إضافة عقار جديد
                </Link>
            </div>

            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>العقار</th>
                            <th>السعر</th>
                            <th>النوع</th>
                            <th>المساحة</th>
                            <th>الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {PROPERTIES.map((property) => (
                            <tr key={property.id}>
                                <td>
                                    <div className={styles.propertyInfo}>
                                        {/* Placeholder for thumbnail */}
                                        <div
                                            className={styles.thumbnail}
                                            style={{ background: property.imageUrl ? `url(${property.imageUrl}) center/cover` : '#cbd5e1' }}
                                        />
                                        <div>
                                            <div className={styles.propertyName}>{property.title}</div>
                                            <div className={styles.propertyLocation}>{property.location}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className={styles.price}>{property.price} ريال</td>
                                <td>
                                    {property.type === 'sale' ? 'بيع' : 'إيجار'} - {' '}
                                    {property.category === 'villa' ? 'فيلا' :
                                        property.category === 'apartment' ? 'شقة' : 'أرض'}
                                </td>
                                <td>{property.area} م²</td>
                                <td>
                                    <div className={styles.actions}>
                                        <button className={`${styles.actionBtn} ${styles.editBtn}`}>تعديل</button>
                                        <button className={`${styles.actionBtn} ${styles.deleteBtn}`}>حذف</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
