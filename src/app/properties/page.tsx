'use client';

import { useState, useMemo } from 'react';
import PropertyCard from '@/components/PropertyCard';
import { PROPERTIES } from '@/data/properties';
import styles from './page.module.css';

export default function PropertiesPage() {
    const [filters, setFilters] = useState({
        type: 'all', // 'all', 'sale', 'rent'
        category: 'all', // 'all', 'villa', 'apartment', 'land'
        minPrice: '',
        maxPrice: '',
        city: 'all'
    });

    const filteredProperties = useMemo(() => {
        return PROPERTIES.filter(property => {
            // Filter by Type
            if (filters.type !== 'all' && property.type !== filters.type) return false;

            // Filter by Category
            if (filters.category !== 'all' && property.category !== filters.category) return false;

            // Filter by City
            if (filters.city !== 'all' && property.city !== filters.city) return false;

            // Filter by Price
            const min = filters.minPrice ? Number(filters.minPrice) : 0;
            const max = filters.maxPrice ? Number(filters.maxPrice) : Infinity;

            if (property.priceValue < min || property.priceValue > max) return false;

            return true;
        });
    }, [filters]);

    const handleFilterChange = (key: string, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className={`container ${styles.container}`}>
            <div className={styles.header}>
                <h1 className={styles.title}>العقارات المتاحة</h1>
                <p className={styles.subtitle}>تصفح أحدث العقارات المعروضة للبيع والإيجار</p>
            </div>

            <div className={styles.content}>
                {/* Sidebar Filters */}
                <aside className={styles.filters}>
                    <div className={styles.filterGroup}>
                        <h3 className={styles.filterTitle}>نوع العرض</h3>
                        <select
                            className={styles.select}
                            value={filters.type}
                            onChange={(e) => handleFilterChange('type', e.target.value)}
                        >
                            <option value="all">الكل</option>
                            <option value="sale">للبيع</option>
                            <option value="rent">للإيجار</option>
                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <h3 className={styles.filterTitle}>نوع العقار</h3>
                        <select
                            className={styles.select}
                            value={filters.category}
                            onChange={(e) => handleFilterChange('category', e.target.value)}
                        >
                            <option value="all">الكل</option>
                            <option value="villa">فيلا</option>
                            <option value="apartment">شقة</option>
                            <option value="land">أرض</option>
                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <h3 className={styles.filterTitle}>المدينة</h3>
                        <select
                            className={styles.select}
                            value={filters.city}
                            onChange={(e) => handleFilterChange('city', e.target.value)}
                        >
                            <option value="all">الكل</option>
                            <option value="الرياض">الرياض</option>
                            <option value="جدة">جدة</option>
                            <option value="الخبر">الخبر</option>
                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <h3 className={styles.filterTitle}>السعر (ريال)</h3>
                        <div className={styles.rangeInputs}>
                            <input
                                type="number"
                                placeholder="من"
                                className={styles.input}
                                value={filters.minPrice}
                                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                            />
                            <input
                                type="number"
                                placeholder="إلى"
                                className={styles.input}
                                value={filters.maxPrice}
                                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                            />
                        </div>
                    </div>
                </aside>

                {/* Properties Grid */}
                <main>
                    {filteredProperties.length > 0 ? (
                        <div className={styles.grid}>
                            {filteredProperties.map(property => (
                                <PropertyCard key={property.id} property={property} />
                            ))}
                        </div>
                    ) : (
                        <div className={styles.noResults}>
                            <h3>لا توجد عقارات تطابق بحثك</h3>
                            <p>حاول تغيير معايير البحث</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
