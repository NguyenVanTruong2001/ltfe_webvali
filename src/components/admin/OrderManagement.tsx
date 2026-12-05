import AdminPageHeader from "./AdminPage-Header.tsx";
import {useState} from "react";
import {formatPrice} from "../../lib/productList/format.ts";
import {OrdersData, type OrderInterface, type OrderStatus} from "../../dataset/Orders.tsx";
import {formatOrderDate} from "../../lib/orders/history.ts";

export const ORDER_STATUS_MAP: Record<OrderStatus, { label: string; className: string; color: string }> = {
    pending: { label: 'Chờ xác nhận', className: 'statusBadge isPending', color: '#5f7185' },
    shipping: { label: 'Đang giao hàng', className: 'statusBadge isShipping', color: '#ffc400' },
    delivered: { label: 'Đã giao', className: 'statusBadge isDelivered', color: '#1e7a5c' },
    cancelled: { label: 'Đã hủy', className: 'statusBadge isCancelled', color: '#d13438' },
};

export default function OrderManagement() {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedOrder, setSelectedOrder] = useState<OrderInterface>(null);

    const filteredOrders = OrdersData.filter((o: OrderInterface) => {
        const matchStatus = statusFilter === 'all' || o.status === statusFilter;
        const matchQuery =
            o.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (o.customer?.fullName ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (o.customer?.phone ?? "").includes(searchTerm);
        return matchStatus && matchQuery;
    });

    return (
        <>
            <AdminPageHeader />
            <div className="adminWrapper">
                <div className="container">
                    <div className="adminHeaderBar">
                        <div>
                            <span className="adminBadge">Hệ thống quản trị</span>
                            <h1 className="pageTitle" style={{ marginTop: 8 }}>
                                Quản lý đơn hàng
                            </h1>
                            <p className="pageSub">
                                Quản lý danh mục vali, đơn đặt hàng, tài khoản khách hàng và đánh giá sản phẩm.
                            </p>
                        </div>
                    </div>
                    <section className="panel">
                        <div className="panelHead">
                            <h2 className="panelTitle">Quản lý Đơn hàng ({filteredOrders.length})</h2>
                        </div>

                        <div className="adminToolbar">
                            <input
                                type="search"
                                className="adminSearchInput"
                                placeholder="Tìm mã đơn, tên khách, SĐT..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />

                            <div className="starFilter">
                                {[
                                    { key: 'all', label: 'Tất cả' },
                                    { key: 'pending', label: 'Chờ xác nhận' },
                                    { key: 'shipping', label: 'Đang giao' },
                                    { key: 'delivered', label: 'Đã giao' },
                                    { key: 'cancelled', label: 'Đã hủy' },
                                ].map((st) => (
                                    <button
                                        key={st.key}
                                        type="button"
                                        className={`chip ${statusFilter === st.key ? 'isActive' : ''}`}
                                        onClick={() => setStatusFilter(st.key)}
                                    >
                                        {st.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="adminTableWrap">
                            <table className="adminTable">
                                <thead>
                                <tr>
                                    <th>Mã đơn</th>
                                    <th>Khách hàng</th>
                                    <th>Ngày đặt</th>
                                    <th>Tổng tiền</th>
                                    <th>Trạng thái</th>
                                    <th>Cập nhật trạng thái</th>
                                    <th>Chi tiết</th>
                                </tr>
                                </thead>
                                <tbody>
                                {filteredOrders.map((order: OrderInterface) => (
                                    <tr key={order.code}>
                                        <td>
                                            <strong style={{ fontFamily: 'var(--fontDisplay)', fontSize: 18 }}>
                                                {order.code}
                                            </strong>
                                        </td>
                                        <td>
                                            <strong>{order.customer?.fullName ?? "Khách hàng Valigo"}</strong>
                                            <div style={{ fontSize: 13, color: 'var(--inkSoft)' }}>
                                                {order.customer?.phone}
                                            </div>
                                        </td>
                                        <td>{formatOrderDate(order.placedAt)}</td>
                                        <td>
                                            <strong>{formatPrice(order.total ?? 0)}</strong>
                                        </td>
                                        <td>
                                            <span className={ORDER_STATUS_MAP[order.status].className}>
                                                {ORDER_STATUS_MAP[order.status].label}
                                            </span>
                                        </td>
                                        <td>
                                            <select
                                                className="sortSelect"
                                                style={{ height: 36, fontSize: 13 }}
                                                value={order.status}
                                            >
                                                <option value="pending">Chờ xác nhận</option>
                                                <option value="shipping">Đang giao hàng</option>
                                                <option value="delivered">Đã giao</option>
                                                <option value="cancelled">Đã hủy</option>
                                            </select>
                                        </td>
                                        <td>
                                            <button
                                                type="button"
                                                className="btn btnPrimary btnSm"
                                                style={{background: "lightblue"}}
                                                onClick={() => setSelectedOrder(order)}
                                            >
                                                Chi tiết
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>

                        {selectedOrder && (
                            <div className="adminModalBackdrop">
                                <div className="adminModal">
                                    <div className="adminModalHead">
                                        <div>
                                            <h3 className="panelTitle">Đơn hàng {selectedOrder.code}</h3>
                                            <div style={{ fontSize: 13, color: 'var(--inkSoft)' }}>
                                                <p>Ngày đặt: {formatOrderDate(selectedOrder.placedAt)}</p>
                                                <p>Thanh toán: {selectedOrder.paymentMethod}</p>
                                                <p>Trạng thái: {selectedOrder.status}</p>
                                            </div>
                                        </div>
                                        <button type="button" className="textAction" onClick={() => setSelectedOrder(null)}>
                                            Đóng ✕
                                        </button>
                                    </div>

                                    <div style={{ display: 'grid', gap: 10, marginBottom: 20, fontSize: 14 }}>
                                        <div>
                                            Người nhận: {selectedOrder.customer?.fullName}
                                        </div>
                                        <div>
                                            Email: {selectedOrder.customer?.email}
                                        </div>
                                        <div>
                                            Địa chỉ giao: {selectedOrder.customer?.address}, {selectedOrder.customer?.ward}, {selectedOrder.customer?.district}, {selectedOrder.customer?.province}
                                        </div>
                                        <div>
                                            Số điện thoại: {selectedOrder.customer?.phone}
                                        </div>
                                        <div>
                                            Ngày nhận hàng: {formatOrderDate(selectedOrder.deliveredAt)}
                                        </div>
                                        <div>
                                            Ghi chú: {selectedOrder.customer?.note}
                                        </div>
                                    </div>

                                    <div className="adminTableWrap">
                                        <table className="adminTable">
                                            <thead>
                                            <tr>
                                                <th>STT</th>
                                                <th>Sản phẩm</th>
                                                <th>Màu sắc - Kích cỡ</th>
                                                <th>SL</th>
                                                <th>Đơn giá</th>
                                            </tr>
                                            </thead>
                                            <tbody>
                                            {selectedOrder.items.map((item, idx) => (
                                                <tr key={idx}>
                                                    <td>{idx + 1}</td>
                                                    <td>
                                                        <strong>{item.name}</strong>
                                                    </td>
                                                    <td>
                                                        {item.color} - {item.size}
                                                    </td>
                                                    <td>{item.quantity}</td>
                                                    <td>{formatPrice(item.price * item.quantity)}</td>
                                                </tr>
                                            ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <div
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            marginTop: 20,
                                            paddingTop: 16,
                                            borderTop: '1px solid var(--line)',
                                        }}
                                    >
                                        <span>Tổng cộng:</span>
                                        <span>{formatPrice(selectedOrder.subtotal ?? 0)}</span>
                                    </div>
                                    <div
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            marginTop: 10,
                                        }}
                                    >
                                        <span>Phí vận chuyển:</span>
                                        <span>{formatPrice(selectedOrder.shippingFee ?? 0)}</span>
                                    </div>
                                    <div
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            marginTop: 10,
                                        }}
                                    >
                                        <span>Voucher:</span>
                                        <span>{selectedOrder.voucherCode} (-{formatPrice(selectedOrder.discount ?? 0)})</span>
                                    </div>
                                    <div
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            marginTop: 20,
                                            paddingTop: 16,
                                            borderTop: '1px solid var(--line)',
                                        }}
                                    >
                                        <span>Thành tiền:</span>
                                        <span style={{fontSize: 18}}>{formatPrice(selectedOrder.total ?? 0)}</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </>
    )
}