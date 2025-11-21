import styles from './page.module.css';

export default function AdminDashboard() {
    return (
        <div>
            <div className={styles.grid}>
                {/* Stats Cards */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <span className={styles.cardTitle}>إجمالي العقارات</span>
                        <span className={styles.icon}>🏢</span>
                    </div>
                    <div className={styles.value}>24</div>
                    <div className={`${styles.trend} ${styles.positive}`}>
                        <span>↑</span>
                        <span>12% من الشهر الماضي</span>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <span className={styles.cardTitle}>العملاء الجدد</span>
                        <span className={styles.icon}>👥</span>
                    </div>
                    <div className={styles.value}>156</div>
                    <div className={`${styles.trend} ${styles.positive}`}>
                        <span>↑</span>
                        <span>8% من الشهر الماضي</span>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <span className={styles.cardTitle}>المشاهدات</span>
                        <span className={styles.icon}>👁️</span>
                    </div>
                    <div className={styles.value}>3.2k</div>
                    <div className={`${styles.trend} ${styles.negative}`}>
                        <span>↓</span>
                        <span>3% من الشهر الماضي</span>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <span className={styles.cardTitle}>الطلبات النشطة</span>
                        <span className={styles.icon}>⚡</span>
                    </div>
                    <div className={styles.value}>12</div>
                    <div className={styles.trend} style={{ color: 'var(--muted)' }}>
                        <span>•</span>
                        <span>تحديث قبل 5 دقائق</span>
                    </div>
                </div>
            </div>

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>أحدث الطلبات (Leads)</h3>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>العميل</th>
                            <th>نوع الطلب</th>
                            <th>العقار</th>
                            <th>التاريخ</th>
                            <th>الحالة</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>أحمد محمد</td>
                            <td>شراء</td>
                            <td>فيلا حي النخيل</td>
                            <td>2023-11-20</td>
                            <td><span className={`${styles.status} ${styles.statusNew}`}>جديد</span></td>
                        </tr>
                        <tr>
                            <td>سارة العلي</td>
                            <td>إيجار</td>
                            <td>شقة حي الملقا</td>
                            <td>2023-11-19</td>
                            <td><span className={`${styles.status} ${styles.statusContacted}`}>تم التواصل</span></td>
                        </tr>
                        <tr>
                            <td>خالد عبدالله</td>
                            <td>استشارة</td>
                            <td>-</td>
                            <td>2023-11-19</td>
                            <td><span className={`${styles.status} ${styles.statusNew}`}>جديد</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
