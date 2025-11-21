import styles from './page.module.css';

export default function AdminCRMPage() {
    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>إدارة العملاء (CRM)</h1>
                <button className="btn btn-primary">
                    + إضافة عميل
                </button>
            </div>

            <div className={styles.filters}>
                <button className={`${styles.filterBtn} ${styles.active}`}>الكل</button>
                <button className={styles.filterBtn}>جديد</button>
                <button className={styles.filterBtn}>تم التواصل</button>
                <button className={styles.filterBtn}>مغلق</button>
            </div>

            <div className={styles.leadsGrid}>
                {/* Lead Card 1 */}
                <div className={styles.leadCard}>
                    <div className={styles.leadHeader}>
                        <div>
                            <div className={styles.leadName}>أحمد محمد</div>
                            <div className={styles.leadDate}>منذ ساعتين</div>
                        </div>
                        <span className={`${styles.status} ${styles.statusNew}`}>جديد</span>
                    </div>

                    <div className={styles.leadDetails}>
                        <div className={styles.detailItem}>
                            <span>📱</span> 0501234567
                        </div>
                        <div className={styles.detailItem}>
                            <span>📧</span> ahmed@example.com
                        </div>
                        <div className={styles.detailItem}>
                            <span>🏠</span> مهتم بـ: فيلا حي النخيل
                        </div>
                    </div>

                    <div className={styles.leadActions}>
                        <button className={styles.actionBtn}>
                            <span>📞</span> اتصال
                        </button>
                        <button className={styles.actionBtn}>
                            <span>💬</span> واتساب
                        </button>
                    </div>
                </div>

                {/* Lead Card 2 */}
                <div className={styles.leadCard}>
                    <div className={styles.leadHeader}>
                        <div>
                            <div className={styles.leadName}>سارة العلي</div>
                            <div className={styles.leadDate}>أمس</div>
                        </div>
                        <span className={`${styles.status} ${styles.statusContacted}`}>تم التواصل</span>
                    </div>

                    <div className={styles.leadDetails}>
                        <div className={styles.detailItem}>
                            <span>📱</span> 0559876543
                        </div>
                        <div className={styles.detailItem}>
                            <span>📧</span> sara@example.com
                        </div>
                        <div className={styles.detailItem}>
                            <span>🏢</span> مهتم بـ: شقة تمليك
                        </div>
                    </div>

                    <div className={styles.leadActions}>
                        <button className={styles.actionBtn}>
                            <span>📝</span> ملاحظات
                        </button>
                        <button className={styles.actionBtn}>
                            <span>📅</span> موعد
                        </button>
                    </div>
                </div>

                {/* Lead Card 3 */}
                <div className={styles.leadCard}>
                    <div className={styles.leadHeader}>
                        <div>
                            <div className={styles.leadName}>شركة الأفق</div>
                            <div className={styles.leadDate}>2023-11-18</div>
                        </div>
                        <span className={`${styles.status} ${styles.statusClosed}`}>مغلق (ناجح)</span>
                    </div>

                    <div className={styles.leadDetails}>
                        <div className={styles.detailItem}>
                            <span>📱</span> 0112345678
                        </div>
                        <div className={styles.detailItem}>
                            <span>📧</span> contact@horizon.com
                        </div>
                        <div className={styles.detailItem}>
                            <span>📢</span> خدمة تسويق عقاري
                        </div>
                    </div>

                    <div className={styles.leadActions}>
                        <button className={styles.actionBtn}>
                            <span>📂</span> التفاصيل
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
