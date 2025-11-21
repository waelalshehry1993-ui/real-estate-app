'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ImageUploader from '@/components/admin/ImageUploader';
import styles from './page.module.css';

export default function AddPropertyPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form State
    const [listingType, setListingType] = useState<'single' | 'project'>('single');
    const [images, setImages] = useState<string[]>([]);
    const [coverImage, setCoverImage] = useState('');
    const [units, setUnits] = useState<any[]>([]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        alert(listingType === 'project' ? 'تم إضافة المشروع بنجاح!' : 'تم إضافة العقار بنجاح!');
        router.push('/admin/properties');
    };

    const addUnit = () => {
        setUnits([...units, { type: 'apartment', area: 0, price: 0, beds: 0, baths: 0 }]);
    };

    const removeUnit = (index: number) => {
        setUnits(units.filter((_, i) => i !== index));
    };

    const updateUnit = (index: number, field: string, value: any) => {
        const newUnits = [...units];
        newUnits[index] = { ...newUnits[index], [field]: value };
        setUnits(newUnits);
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    {listingType === 'project' ? 'إضافة مشروع جديد' : 'إضافة عقار جديد'}
                </h1>
            </div>

            <div className={styles.formCard}>
                <form onSubmit={handleSubmit} className={styles.formGrid}>

                    {/* Listing Type Selection */}
                    <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                        <label className={styles.label}>نوع الإضافة</label>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                type="button"
                                onClick={() => setListingType('single')}
                                style={{
                                    flex: 1,
                                    padding: '1rem',
                                    border: listingType === 'single' ? '2px solid var(--primary)' : '1px solid var(--border)',
                                    background: listingType === 'single' ? '#e0f2fe' : 'white',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold'
                                }}
                            >
                                عقار فردي
                            </button>
                            <button
                                type="button"
                                onClick={() => setListingType('project')}
                                style={{
                                    flex: 1,
                                    padding: '1rem',
                                    border: listingType === 'project' ? '2px solid var(--primary)' : '1px solid var(--border)',
                                    background: listingType === 'project' ? '#e0f2fe' : 'white',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold'
                                }}
                            >
                                مشروع سكني
                            </button>
                        </div>
                    </div>

                    {/* Basic Info */}
                    <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                        <label className={styles.label}>
                            {listingType === 'project' ? 'اسم المشروع' : 'عنوان العقار'}
                        </label>
                        <input required type="text" className={styles.input} placeholder="مثال: فيلا فاخرة / مشروع السعادة" />
                    </div>

                    {/* Image Upload */}
                    <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                        <label className={styles.label}>الصور (اختر الصورة الرئيسية بالضغط عليها)</label>
                        <ImageUploader
                            images={images}
                            onImagesChange={setImages}
                            coverImage={coverImage}
                            onCoverChange={setCoverImage}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            {listingType === 'project' ? 'يبدأ السعر من (ريال)' : 'السعر (ريال)'}
                        </label>
                        <input required type="number" className={styles.input} placeholder="0" />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            {listingType === 'project' ? 'إجمالي المساحة (م²)' : 'المساحة (م²)'}
                        </label>
                        <input required type="number" className={styles.input} placeholder="0" />
                    </div>

                    {/* Location */}
                    <div className={styles.formGroup}>
                        <label className={styles.label}>المدينة</label>
                        <select className={styles.select}>
                            <option value="Riyadh">الرياض</option>
                            <option value="Jeddah">جدة</option>
                            <option value="Khobar">الخبر</option>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>الحي</label>
                        <input required type="text" className={styles.input} placeholder="اسم الحي" />
                    </div>

                    {/* Project Specific: Units Management */}
                    {listingType === 'project' && (
                        <div className={`${styles.formGroup} ${styles.fullWidth}`} style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <label className={styles.label} style={{ marginBottom: 0 }}>وحدات المشروع</label>
                                <button type="button" onClick={addUnit} className={styles.submitBtn} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                                    + إضافة وحدة
                                </button>
                            </div>

                            {units.length === 0 ? (
                                <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '1rem' }}>لا توجد وحدات مضافة بعد</p>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {units.map((unit, idx) => (
                                        <div key={idx} style={{ background: 'white', padding: '1rem', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                                <div>
                                                    <label className={styles.label} style={{ fontSize: '0.8rem' }}>اسم الوحدة</label>
                                                    <input
                                                        type="text"
                                                        className={styles.input}
                                                        placeholder="مثال: نموذج A"
                                                        value={unit.unitName || ''}
                                                        onChange={(e) => updateUnit(idx, 'unitName', e.target.value)}
                                                    />
                                                </div>
                                                <div>
                                                    <label className={styles.label} style={{ fontSize: '0.8rem' }}>النوع</label>
                                                    <select
                                                        className={styles.select}
                                                        value={unit.type}
                                                        onChange={(e) => updateUnit(idx, 'type', e.target.value)}
                                                    >
                                                        <option value="apartment">شقة</option>
                                                        <option value="villa">فيلا</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
                                                <div>
                                                    <label className={styles.label} style={{ fontSize: '0.8rem' }}>المساحة</label>
                                                    <input
                                                        type="number"
                                                        className={styles.input}
                                                        value={unit.area}
                                                        onChange={(e) => updateUnit(idx, 'area', e.target.value)}
                                                    />
                                                </div>
                                                <div>
                                                    <label className={styles.label} style={{ fontSize: '0.8rem' }}>السعر</label>
                                                    <input
                                                        type="number"
                                                        className={styles.input}
                                                        value={unit.price}
                                                        onChange={(e) => updateUnit(idx, 'price', e.target.value)}
                                                    />
                                                </div>
                                                <div>
                                                    <label className={styles.label} style={{ fontSize: '0.8rem' }}>الغرف</label>
                                                    <input
                                                        type="number"
                                                        className={styles.input}
                                                        value={unit.beds}
                                                        onChange={(e) => updateUnit(idx, 'beds', e.target.value)}
                                                    />
                                                </div>
                                                <div>
                                                    <label className={styles.label} style={{ fontSize: '0.8rem' }}>دورات المياه</label>
                                                    <input
                                                        type="number"
                                                        className={styles.input}
                                                        value={unit.baths}
                                                        onChange={(e) => updateUnit(idx, 'baths', e.target.value)}
                                                    />
                                                </div>
                                            </div>

                                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'end' }}>
                                                <div style={{ flex: 1 }}>
                                                    <label className={styles.label} style={{ fontSize: '0.8rem' }}>مكونات إضافية</label>
                                                    <input
                                                        type="text"
                                                        className={styles.input}
                                                        placeholder="مثال: غرفة خادمة، بلكونة..."
                                                        value={unit.additionalComponents || ''}
                                                        onChange={(e) => updateUnit(idx, 'additionalComponents', e.target.value)}
                                                    />
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => removeUnit(idx)}
                                                    style={{ color: 'red', background: 'none', border: '1px solid red', borderRadius: '4px', cursor: 'pointer', padding: '0.75rem 1rem', fontWeight: 'bold' }}
                                                >
                                                    حذف الوحدة
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Single Property Specific Fields */}
                    {listingType === 'single' && (
                        <>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>نوع العرض</label>
                                <select className={styles.select}>
                                    <option value="sale">بيع</option>
                                    <option value="rent">إيجار</option>
                                </select>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>تصنيف العقار</label>
                                <select className={styles.select}>
                                    <option value="villa">فيلا</option>
                                    <option value="apartment">شقة</option>
                                    <option value="land">أرض</option>
                                </select>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>غرف النوم</label>
                                <input type="number" className={styles.input} placeholder="0" />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>دورات المياه</label>
                                <input type="number" className={styles.input} placeholder="0" />
                            </div>
                        </>
                    )}

                    {/* Description */}
                    <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                        <label className={styles.label}>وصف {listingType === 'project' ? 'المشروع' : 'العقار'}</label>
                        <textarea className={styles.textarea} placeholder="اكتب وصفاً تفصيلياً..."></textarea>
                    </div>

                    {/* Actions */}
                    <div className={`${styles.actions} ${styles.fullWidth}`}>
                        <Link href="/admin/properties" className={styles.cancelBtn}>
                            إلغاء
                        </Link>
                        <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                            {isSubmitting ? 'جاري الحفظ...' : 'حفظ'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
