import React, { useMemo, useState } from 'react';
import type { ProductInterface } from '../../dataset/Products.tsx';
import {formatPrice} from "../../lib/productList/format.ts";
import type {OrderInterface, OrderStatus} from "../../dataset/Orders.tsx";

const ORDER_STATUS_MAP: Record<OrderStatus, { label: string; className: string; color: string }> = {
    pending: { label: 'Chờ xác nhận', className: 'statusBadge isPending', color: '#5f7185' },
    shipping: { label: 'Đang giao hàng', className: 'statusBadge isShipping', color: '#ffc400' },
    delivered: { label: 'Đã giao', className: 'statusBadge isDelivered', color: '#1e7a5c' },
    cancelled: { label: 'Đã hủy', className: 'statusBadge isCancelled', color: '#d13438' },
};

export interface ReviewInterface {
    id: string;
    productId: number;
    productName: string;
    productSku: string;
    userName: string;
    rating: number;
    comment: string;
    date: string;
}

interface AdminOverviewTabProps {
    products: ProductInterface[];
    orders: OrderInterface[];
    reviews: ReviewInterface[];
    onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

export const DashboardCharts: React.FC<AdminOverviewTabProps> =
    ({products, orders, reviews, onUpdateOrderStatus,}) => {
    const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

    const deliveredRevenue = useMemo(
        () => orders.filter((o) => o.status === 'delivered').reduce((s, o) => s + (o.total ?? 0), 0),
        [orders]
    );

    // 1. Doanh thu 6 tháng
    const monthlyRevenue = useMemo(() => {
        const base = [
            { month: 'T7/26', value: 18500000, orders: 9 },
            { month: 'T8/26', value: 24200000, orders: 12 },
            { month: 'T9/26', value: 21800000, orders: 11 },
            { month: 'T10/26', value: 29600000, orders: 15 },
            { month: 'T11/26', value: 34100000, orders: 18 },
            {
                month: 'T12/26',
                value: 26400000 + deliveredRevenue,
                orders: 14 + orders.filter((o) => o.status === 'delivered').length,
            },
        ];
        const max = Math.max(...base.map((b) => b.value), 1);
        return base.map((b) => ({ ...b, pct: Math.round((b.value / max) * 100) }));
    }, [deliveredRevenue, orders]);

    // 2. Cơ cấu danh mục
    const categoryStats = useMemo(() => {
        const map: Record<string, { label: string; color: string; count: number }> = {
            'suitchase-hard': { label: 'Vali khung nhôm', color: '#12263a', count: 0 },
            'suitcase-soft': { label: 'Vali nhựa PP', color: '#ffc400', count: 0 },
            'travel-bag': { label: 'Vali nhựa PC', color: '#1e7a5c', count: 0 },
            'accessory': { label: 'Vali vải', color: '#d13438', count: 0 },
        };
        products.forEach((p) => {
            if (map[p.category]) map[p.category].count += 1;
        });
        const list = Object.values(map);
        const total = products.length || 1;
        return {
            list: list.map((item) => (
                { ...item, pct: Math.round((item.count / total) * 100) })), total};
    }, [products]);

    // 3. Phân bổ thương hiệu
    const brandStats = useMemo(() => {
        const counts: Record<string, number> = {};
        products.forEach((p) => {
            counts[p.brand] = (counts[p.brand] || 0) + 1;
        });
        return Object.entries(counts)
            .map(([brand, count]) => ({
                brand,
                count,
                pct: Math.round((count / (products.length || 1)) * 100),
            }))
            .sort((a, b) => b.count - a.count);
    }, [products]);

    // 4. Trạng thái đơn hàng
    const orderBreakdown = useMemo(() => {
        const keys: OrderStatus[] = ['delivered', 'shipping', 'pending', 'cancelled'];
        return keys.map((st) => {
            const list = orders.filter((o) => o.status === st);
            return {
                status: st,
                label: ORDER_STATUS_MAP[st].label,
                color: ORDER_STATUS_MAP[st].color,
                count: list.length,
                amount: list.reduce((s, o) => s + (o.total ?? 0), 0),
                pct: orders.length ? Math.round((list.length / orders.length) * 100) : 0,
            };
        });
    }, [orders]);

    // 5. Phân bổ đánh giá sao
    const ratingBreakdown = useMemo(() => {
        const total = reviews.length || 1;
        return [5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter((r) => r.rating === star).length;
            return { star, count, pct: Math.round((count / total) * 100) };
        });
    }, [reviews]);

    const topProducts = useMemo(
        () =>
            [...products]
                .sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.rating - a.rating)
                .slice(0, 4),
        [products]
    );

    const donutGradient = useMemo(() => {
        let acc = 0;
        const stops = categoryStats.list.map((item) => {
            const start = acc;
            acc += item.pct;
            return `${item.color} ${start}% ${acc}%`;
        });
        return `conic-gradient(${stops.join(', ')})`;
    }, [categoryStats]);

    return (
        <div style={{ display: 'grid', gap: 24 }}>
            {/* Hàng 1: Biểu đồ Doanh thu 6 tháng & Trạng thái Đơn hàng */}
            <div className="overviewGrid">
                <section className="panel">
                    <div className="panelHead">
                        <div>
                            <h2 className="panelTitle">Doanh thu 6 tháng gần nhất</h2>
                            <p className="pageNote">Tự động cập nhật khi duyệt đơn hàng sang "Đã giao"</p>
                        </div>
                        <span className="tag isDefault">Đơn vị: Triệu VNĐ</span>
                    </div>

                    <div className="barChartWrap">
                        {monthlyRevenue.map((item, idx) => (
                            <div
                                key={item.month}
                                className="barCol"
                                onMouseEnter={() => setHoveredMonth(idx)}
                                onMouseLeave={() => setHoveredMonth(null)}
                            >
                                <span className="barVal">
                                    {hoveredMonth === idx ? `${item.orders} đơn`
                                        : `${(item.value / 1000000).toFixed(1)}`}
                                </span>
                                <div
                                    className={`barRect ${idx === monthlyRevenue.length - 1 ? 'isHighlight' : ''}`}
                                    style={{ height: `${Math.max(item.pct, 12)}%` }}
                                    title={`${item.month}: ${formatPrice(item.value)} (${item.orders} đơn)`}
                                />
                                <span className="barLbl">{item.month}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="panel">
                    <div className="panelHead">
                        <div>
                            <h2 className="panelTitle">Trạng thái Đơn hàng</h2>
                            <p className="pageNote">Tỷ trọng theo số lượng & giá trị đơn</p>
                        </div>
                    </div>

                    <div className="hBarList">
                        {orderBreakdown.map((item) => (
                            <div key={item.status} className="hBarItem">
                                <div className="hBarTop">
                                    <span>
                                        <strong>{item.label}</strong> ({item.count} đơn)
                                    </span>
                                    <span style={{ color: 'var(--inkSoft)' }}>{formatPrice(item.amount)}</span>
                                </div>
                                <div className="hBarTrack">
                                    <div
                                        className="hBarFill"
                                        style={{ width: `${item.pct}%`, background: item.color }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <div className="overviewGrid">
                <section className="panel">
                    <div className="panelHead">
                        <h2 className="panelTitle">Cơ cấu Sản phẩm & Thương hiệu</h2>
                    </div>

                    <div className="donutWrap">
                        <div className="donutRing" style={{ background: donutGradient }}>
                            <div className="donutCenter">
                                <strong>{categoryStats.total}</strong>
                                <span>Mẫu mã</span>
                            </div>
                        </div>

                        <div className="legendList">
                            {categoryStats.list.map((cat) => (
                                <div key={cat.label} className="legendRow">
                                    <span className="legendLeft">
                                        <i className="legendDot" style={{ background: cat.color }} />
                                        {cat.label}
                                    </span>
                                    <strong>
                                        {cat.count} ({cat.pct}%)
                                    </strong>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--line)' }}>
                        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: 'var(--inkSoft)' }}>
                            PHÂN BỔ THEO THƯƠNG HIỆU
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                            {brandStats.map((b) => (
                                <div key={b.brand} style={{ padding: '8px 12px', background: 'var(--sky)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                                        <strong>{b.brand}</strong>
                                        <span>{b.count} SP ({b.pct}%)</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="panel">
                    <div className="panelHead">
                        <div>
                            <h2 className="panelTitle">Phân bổ Đánh giá Sản phẩm</h2>
                            <p className="pageNote">Tổng hợp từ phản hồi thực tế của khách hàng</p>
                        </div>
                    </div>

                    <ul className="barList" style={{ maxWidth: '100%' }}>
                        {ratingBreakdown.map((r) => (
                            <li key={r.star} className="barRow">
                                <span style={{ fontWeight: 600 }}>{r.star} sao</span>
                                <div className="barTrack">
                                    <span className="barFill"
                                          style={{ '--barWidth': `${r.pct}%`, width: `${r.pct}%` } as React.CSSProperties}
                                    />
                                </div>
                                <span className="barCount">{r.count}</span>
                            </li>
                        ))}
                    </ul>

                    <div style={{marginTop: 24, padding: 16,
                        background: 'var(--sky)', borderLeft: '4px solid var(--strap)',}}>
                        <strong style={{ display: 'block', marginBottom: 4 }}>Gợi ý vận hành hôm nay</strong>
                        <span style={{ fontSize: 14, color: 'var(--inkSoft)' }}>
                            Có <strong>{orders.filter((o) => o.status === 'pending').length}</strong> đơn hàng mới
                            đang chờ xác nhận và{' '}
                            <strong>{products.filter((p) => !p.inStock).length}</strong> sản phẩm đang tạm hết
                            hàng cần nhập bổ sung.
                        </span>
                    </div>
                </section>
            </div>

            {/* Hàng 3: Đơn hàng gần đây & Top Vali bán chạy */}
            <div className="overviewGrid">
                <section className="panel">
                    <div className="panelHead">
                        <h2 className="panelTitle">Đơn hàng cần xử lý gần đây</h2>
                    </div>

                    <div className="adminTableWrap">
                        <table className="adminTable">
                            <thead>
                            <tr>
                                <th>Mã đơn</th>
                                <th>Khách hàng</th>
                                <th>Tổng tiền</th>
                                <th>Trạng thái</th>
                            </tr>
                            </thead>
                            <tbody>
                            {orders.slice(0, 4).map((o) => (
                                <tr key={o.code}>
                                    <td>
                                        <strong>{o.code}</strong>
                                        <div style={{ fontSize: 12, color: 'var(--inkSoft)' }}>{o.placedAt}</div>
                                    </td>
                                    <td>{o.customer?.fullName ?? "Khách hàng Valigo"}</td>
                                    <td>
                                        <strong>{formatPrice(o.total ?? 0)}</strong>
                                    </td>
                                    <td>
                                        <select
                                            className="sortSelect"
                                            style={{ height: 34, fontSize: 12, padding: '0 8px' }}
                                            value={o.status}
                                            onChange={(e) =>
                                                onUpdateOrderStatus(o.code, e.target.value as OrderStatus)
                                            }
                                        >
                                            <option value="pending">Chờ xác nhận</option>
                                            <option value="shipping">Đang giao</option>
                                            <option value="delivered">Đã giao</option>
                                            <option value="cancelled">Đã hủy</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="panel">
                    <div className="panelHead">
                        <h2 className="panelTitle">Top Sản phẩm Nổi bật</h2>
                    </div>

                    <div style={{ display: 'grid', gap: 12 }}>
                        {topProducts.map((p, idx) => (
                            <div
                                key={p.id}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12,
                                    padding: 10,
                                    border: '1px solid var(--line)',
                                }}
                            >
                                <span style={{
                                    width: 26,
                                    height: 26,
                                    display: 'grid',
                                    placeItems: 'center',
                                    background: idx === 0 ? 'var(--strap)' : 'var(--sky)',
                                    fontWeight: 700,
                                    fontSize: 13,
                                }}
                                >
                                    #{idx + 1}
                                </span>
                                <img src={p.images[0]} alt={p.name} className="adminThumb" style={{ width: 44, height: 44 }} />
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div
                                        style={{
                                            fontWeight: 600,
                                            fontSize: 14,
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                        }}
                                    >
                                        {p.name}
                                    </div>
                                    <div style={{ fontSize: 12, color: 'var(--inkSoft)' }}>
                                        {p.brand} • ★ {p.rating} ({p.reviewCount} đánh giá)
                                    </div>
                                </div>
                                <strong style={{ fontFamily: 'var(--fontDisplay)', fontSize: 18 }}>
                                    {formatPrice(p.price)}
                                </strong>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};