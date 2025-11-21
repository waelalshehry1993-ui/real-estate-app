'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Property } from '@/data/properties';
import styles from './page.module.css';

export default function PropertyView({ property }: { property: Property }) {
    const [activeImage, setActiveImage] = useState(property.imageUrl);

    return (
        <div className={styles.container}>
            <div className="container">
                <div className={styles.grid}>
                    {/* Right Column: Content */}
                    <div className={styles.content}>
                        {/* Gallery */}
                        <div className={styles.gallery}>
                            <div style={{ position: 'relative', height: '400px' }}>
                                <Image
                                    src={activeImage}
                                    alt={property.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    priority
                                />
                            </div>
                            {property.images && property.images.length > 1 && (
                                <div className={styles.thumbnails}>
                                    {property.images.map((img, idx) => (
                                        <div
                                            key={idx}
                                            className={`${styles.thumbnail} ${activeImage === img ? styles.active : ''}`}
                                            onClick={() => setActiveImage(img)}
                                            style={{ position: 'relative', minWidth: '100px', height: '80px' }}
                                        >
                                            <Image
                                                src={img}
                                                alt={`Thumbnail ${idx + 1}`}
                                                fill
                                                style={{ objectFit: 'cover', borderRadius: '4px' }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Date Added */}
                        <div style={{ marginBottom: '1rem', color: 'var(--muted)', fontSize: '0.9rem' }}>
                            تاريخ الإضافة: {property.dateAdded}
                        </div>

                        {/* Description */}
                        <section className={styles.section}>
                            <h3 className={styles.sectionTitle}>
                                {property.listingType === 'project' ? 'عن المشروع' : 'الوصف'}
                            </h3>
                            <p className={styles.description}>{property.description}</p>
                        </section>

                        {/* Project Units Section */}
                        {property.listingType === 'project' && property.units && property.units.length > 0 && (
                            <section className={styles.section}>
                                <h3 className={styles.sectionTitle}>الوحدات المتاحة</h3>
                                <div className={styles.unitsGrid}>
                                    {property.units.map((unit, idx) => (
                                        <div key={idx} className={styles.unitCard}>
                                            <div className={styles.unitHeader}>
                                                <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                    <span className={styles.unitType} style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>
                                                        {unit.unitName || (unit.category === 'villa' ? 'فيلا' : 'شقة')}
                                                    </span>
                                                    <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                                                        {unit.category === 'villa' ? 'فيلا' : 'شقة'}
                                                    </span>
                                                </div>
                                                <span className={styles.unitPrice}>{unit.price.toLocaleString()} ريال</span>
                                            </div>

                                            <div className={styles.unitSpecs} style={{ marginTop: '1rem', marginBottom: '1rem', padding: '1rem 0', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <span>📏</span>
                                                    <span>{unit.area} م²</span>
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <span>🛏️</span>
                                                    <span>{unit.beds} غرف</span>
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <span>🚿</span>
                                                    <span>{unit.baths} دورات مياه</span>
                                                </div>
                                            </div>

                                            {unit.additionalComponents && (
                                                <div style={{ fontSize: '0.9rem', color: 'var(--foreground)', marginBottom: '1rem' }}>
                                                    <span style={{ fontWeight: 'bold' }}>مكونات إضافية: </span>
                                                    {unit.additionalComponents}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Key Information (Always Visible) */}
                        <section className={styles.section}>
                            <h3 className={styles.sectionTitle}>المعلومات الرئيسية</h3>
                            <div className={styles.infoGrid}>
                                <div className={styles.infoItem}>
                                    <span className={styles.infoLabel}>المساحة</span>
                                    <span className={styles.infoValue}>{property.area} م²</span>
                                </div>
                                <div className={styles.infoItem}>
                                    <span className={styles.infoLabel}>النوع</span>
                                    <span className={styles.infoValue}>
                                        {property.category === 'villa' ? 'فيلا' : property.category === 'apartment' ? 'شقة' : 'أرض'}
                                    </span>
                                </div>
                                <div className={styles.infoItem}>
                                    <span className={styles.infoLabel}>عدد الوحدات</span>
                                    <span className={styles.infoValue}>{property.unitsCount || '-'}</span>
                                </div>
                                <div className={styles.infoItem}>
                                    <span className={styles.infoLabel}>عرض الشارع</span>
                                    <span className={styles.infoValue}>{property.streetWidth ? `${property.streetWidth} م` : '-'}</span>
                                </div>
                                <div className={styles.infoItem}>
                                    <span className={styles.infoLabel}>عمر العقار</span>
                                    <span className={styles.infoValue}>{property.propertyAge || '-'}</span>
                                </div>
                            </div>
                        </section>

                        {/* Location */}
                        <section className={styles.section}>
                            <div className={styles.locationInfo}>
                                <div className={styles.locationDetails}>
                                    <div>
                                        <span className={styles.infoLabel}>المدينة</span>
                                        <span className={styles.infoValue}>{property.city}</span>
                                    </div>
                                    <div>
                                        <span className={styles.infoLabel}>الحي</span>
                                        <span className={styles.infoValue}>{property.district}</span>
                                    </div>
                                </div>
                                <a href={`https://maps.google.com/?q=${property.location}`} target="_blank" rel="noopener noreferrer" className={styles.viewMapBtn}>
                                    استعرض الموقع
                                </a>
                            </div>
                        </section>

                        {/* Unit Components (Conditional) */}
                        {property.unitComponents && property.unitComponents.length > 0 && (
                            <section className={styles.section}>
                                <h3 className={styles.sectionTitle}>مكونات الوحدة</h3>
                                <div className={styles.chipsContainer}>
                                    {property.unitComponents.map((comp, idx) => (
                                        <span key={idx} className={styles.chip}>{comp}</span>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Video (Conditional) */}
                        {property.videoUrl && (
                            <section className={styles.section}>
                                <h3 className={styles.sectionTitle}>الفيديو</h3>
                                <div className={styles.videoContainer}>
                                    <iframe
                                        src={property.videoUrl}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            </section>
                        )}

                        {/* Features (Conditional) */}
                        {property.features && property.features.length > 0 && (
                            <section className={styles.section}>
                                <h3 className={styles.sectionTitle}>المزايا</h3>
                                <div className={styles.chipsContainer}>
                                    {property.features.map((feature, idx) => (
                                        <span key={idx} className={styles.chip}>{feature}</span>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Guarantees (Conditional) */}
                        {property.guarantees && property.guarantees.length > 0 && (
                            <section className={styles.section}>
                                <h3 className={styles.sectionTitle}>الضمانات</h3>
                                <div className={styles.chipsContainer}>
                                    {property.guarantees.map((guarantee, idx) => (
                                        <span key={idx} className={styles.chip}>{guarantee}</span>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Left Column: Sidebar */}
                    <aside className={styles.sidebar}>
                        <div className={styles.contactCard} id="interest-form">
                            <h3 className={styles.contactTitle}>مهتم بهذا العقار؟</h3>
                            <p className={styles.contactSubtitle}>سجل اهتمامك وسنتواصل معك قريباً</p>

                            <form onSubmit={(e) => e.preventDefault()}>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>الاسم كاملاً</label>
                                    <input type="text" className={styles.input} placeholder="الاسم الثلاثي" />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>رقم الهاتف</label>
                                    <input type="tel" className={styles.input} placeholder="05xxxxxxxx" />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>الرسالة</label>
                                    <textarea className={styles.textarea} placeholder="أنا مهتم بهذا العقار..."></textarea>
                                </div>

                                <button type="submit" className={styles.submitBtn}>إرسال الطلب</button>
                            </form>

                            <div className={styles.contactActions}>
                                <a href="#" className={`${styles.actionBtn} ${styles.whatsappBtn}`}>
                                    <span>واتساب</span>
                                </a>
                                <a href="#" className={`${styles.actionBtn} ${styles.callBtn}`}>
                                    <span>اتصال</span>
                                </a>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
