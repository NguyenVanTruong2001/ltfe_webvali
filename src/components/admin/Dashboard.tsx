import AdminPageHeader from "./AdminPage-Header.tsx";
import {useEffect, useMemo, useState} from "react";
import {useProducts} from "../../hooks/useProducts.ts";
import type {UsersInterface} from "../../dataset/Users.tsx";
import {usersApi} from "../../services/usersApi.ts";
import {OrdersData, type OrderStatus} from "../../dataset/Orders.tsx";
import {formatPrice} from "../../lib/productList/format.ts";
import {DashboardCharts, type ReviewInterface} from "./DashboardCharts.tsx";

export default function AdminPage() {
    const [users, setUsers] = useState<UsersInterface[]>([]);
    useEffect(() => {
        const controller = new AbortController();
        usersApi
            .fetchUsers(controller.signal)
            .then(data => {
                if (!controller.signal.aborted) setUsers(data);
            })
            .catch(err => {
                if (!controller.signal.aborted) console.error(err)
            });
        return () => controller.abort();
    }, []);
    const [orders, setOrders] = useState(OrdersData);
    const {products} = useProducts();
    const reviews = useMemo<ReviewInterface[]>(() => {
        const list: ReviewInterface[] = [];
        products.forEach((p) => {
            p.reviews?.forEach((r, idx) => {
                list.push({
                    id: `${p.id}-${r.id}-${idx}`,
                    productId: p.id,
                    productName: p.name,
                    productSku: p.sku,
                    userName: r.userName,
                    rating: r.rating,
                    comment: r.comment,
                    date: r.date,
                });
            });
        });
        return list;
    }, [products]);

    const stats = useMemo(() => {
        const revenue = orders
            .filter((o) => o.status === 'delivered')
            .reduce((sum, o) => sum + (o.total ?? 0), 0);
        const pendingOrders = orders.filter((o) => o.status === 'pending').length;
        return {
            revenue,
            pendingOrders,
            totalProducts: products.length,
            totalUsers: users.length,
        };
    }, [orders, products, users]);

    const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
        setOrders((prev) => prev.map((o) => (o.code === orderId ? { ...o, status: newStatus } : o)));
    };

    return (<>
        <AdminPageHeader />
        <div className="adminWrapper">
            <div className="container">
                <div className="adminHeaderBar">
                    <div>
                        <span className="adminBadge">Hệ thống quản trị</span>
                        <h1 className="pageTitle" style={{ marginTop: 8 }}>
                            Dashboard
                        </h1>
                        <p className="pageSub">
                            Quản lý danh mục vali, đơn đặt hàng, tài khoản khách hàng và đánh giá sản phẩm.
                        </p>
                    </div>
                </div>
                <ul className="statGrid" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', marginBottom: 32 }}>
                    <li className="statCard">
                        <span className="statLabel">Doanh thu đã giao</span>
                        <strong className="statValue" style={{ fontSize: 32, color: '#1e7a5c' }}>
                            {formatPrice(stats.revenue)}
                        </strong>
                    </li>
                    <li className="statCard">
                        <span className="statLabel">Đơn chờ xác nhận</span>
                        <strong className="statValue">{stats.pendingOrders}</strong>
                    </li>
                    <li className="statCard">
                        <span className="statLabel">Tổng mẫu Vali & Phụ kiện</span>
                        <strong className="statValue">{stats.totalProducts}</strong>
                    </li>
                    <li className="statCard">
                        <span className="statLabel">Tài khoản hệ thống</span>
                        <strong className="statValue">{stats.totalUsers}</strong>
                    </li>
                </ul>
                <DashboardCharts orders={orders} products={products}
                                 reviews={reviews} onUpdateOrderStatus={handleUpdateOrderStatus}/>
            </div>
        </div>
    </>);
}