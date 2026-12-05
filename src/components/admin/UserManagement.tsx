import AdminPageHeader from "./AdminPage-Header.tsx";
import {UsersData, type UsersInterface} from "../../dataset/Users.tsx";
import React, {useState} from "react";
import {getSession} from "../account/session.ts";

export default function UserManagement() {
    const currentUserId = getSession()?.user.id;
    const [selectedUser, setSelectedUser] = useState<UsersInterface>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form, setForm] = useState({
        fullname: "",
        email: "",
        telephone: "",
        password: "",
        role: "User",
    });
    const [editingUser, setEditingUser] = useState<Partial<UsersInterface> | null>(null);

    const filteredUsers = UsersData.filter(
        (u) =>
            u.fullname.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.telephone.includes(searchTerm)
    );

    const openAddModal = () => {
        setEditingUser({
            fullname: "",
            email: "",
            telephone: "",
            password: "",
            role: "User"
        });
        setIsModalOpen(true);
    };

    const openEditModal = (user: UsersInterface) => {
        setEditingUser({ ...user });
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        setForm({ fullname: '', email: '', telephone: '', password: '', role: 'User' });
        setIsModalOpen(false);
    };

    return (
        <>
            <AdminPageHeader />
            <div className="adminWrapper">
                <div className="container">
                    <div className="adminHeaderBar">
                        <div>
                            <span className="adminBadge">Hệ thống quản trị</span>
                            <h1 className="pageTitle" style={{ marginTop: 8 }}>
                                Quản lý người dùng
                            </h1>
                            <p className="pageSub">
                                Quản lý danh mục vali, đơn đặt hàng, tài khoản khách hàng và đánh giá sản phẩm.
                            </p>
                        </div>
                    </div>
                    <section className="panel">
                        <div className="panelHead">
                            <h2 className="panelTitle">Danh sách Tài khoản ({filteredUsers.length})</h2>
                            <button type="button" className="btn btnPrimary" onClick={openAddModal}>
                                Thêm User mới
                            </button>
                        </div>

                        <div className="adminToolbar">
                            <input
                                type="search"
                                className="adminSearchInput"
                                placeholder="Tìm họ tên, email hoặc số điện thoại..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="adminTableWrap">
                            <table className="adminTable">
                                <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Họ và tên</th>
                                    <th>Email</th>
                                    <th>Số điện thoại</th>
                                    <th>Vai trò (Role)</th>
                                    <th>Thao tác</th>
                                </tr>
                                </thead>
                                <tbody>
                                {filteredUsers.map((user) => (
                                    <tr key={user.id}>
                                        <td>#{user.id}</td>
                                        <td>
                                            <strong>{user.fullname}</strong>
                                            {user.id === currentUserId && (
                                                <span className="tag isDefault" style={{ marginLeft: 8 }}>
                                                    Bạn
                                                </span>
                                            )}
                                        </td>
                                        <td>{user.email}</td>
                                        <td>{user.telephone}</td>
                                        <td>{user.role}</td>
                                        <td>
                                            <div className="adminActionGroup">
                                                <button
                                                    type="button"
                                                    className="btn btnPrimary btnSm"
                                                    style={{background: "lightblue"}}
                                                    disabled={user.id === currentUserId}
                                                    onClick={() => setSelectedUser(user)}
                                                >
                                                    Chi tiết
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btnGhost btnSm"
                                                    disabled={user.id === currentUserId}
                                                    onClick={() => openEditModal(user)}
                                                >
                                                    Sửa
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btnDanger btnSm"
                                                    disabled={user.id === currentUserId}
                                                >
                                                    Xóa
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>

                        {isModalOpen && editingUser && (
                            <div className="adminModalBackdrop">
                                <div className="adminModal">
                                    <div className="adminModalHead">
                                        <h3 className="panelTitle">
                                            {editingUser.id
                                                ? `Chỉnh sửa người dùng #${editingUser.id}`
                                                : 'Thêm người dùng mới'}
                                        </h3>
                                        <button type="button" className="textAction" onClick={() => setIsModalOpen(false)}>
                                            Đóng ✕
                                        </button>
                                    </div>

                                    <form onSubmit={handleSubmit} className="fieldGrid">
                                        <div className="formField span2">
                                            <label>Họ và tên *</label>
                                            <input
                                                type="text"
                                                required
                                                value={form.fullname}
                                                onChange={(e) => setForm({ ...form, fullname: e.target.value })}
                                            />
                                        </div>

                                        <div className="formField">
                                            <label>Email *</label>
                                            <input
                                                type="email"
                                                required
                                                value={form.email}
                                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            />
                                        </div>

                                        <div className="formField">
                                            <label>Số điện thoại *</label>
                                            <input
                                                type="tel"
                                                required
                                                value={form.telephone}
                                                onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                                            />
                                        </div>

                                        <div className="formField">
                                            <label>Mật khẩu *</label>
                                            <input
                                                type="password"
                                                required
                                                value={form.password}
                                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                            />
                                        </div>

                                        <div className="formField">
                                            <label>Phân quyền</label>
                                            <select
                                                value={form.role}
                                            >
                                                <option value="User">User</option>
                                                <option value="Admin">Admin</option>
                                            </select>
                                        </div>

                                        <div className="formActions span2">
                                            <button type="button" className="btn btnGhost" onClick={() => setIsModalOpen(false)}>
                                                Hủy
                                            </button>
                                            <button type="submit" className="btn btnPrimary">
                                                {editingUser.id ? 'Lưu thay đổi' : 'Tạo'}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        {selectedUser && (
                            <div className="adminModalBackdrop">
                                <div className="adminModal adminModalLg">
                                    <div className="adminModalHead">
                                        <div>
                                            <h3 className="panelTitle">Thông tin sản phẩm</h3>
                                            <span style={{ fontSize: 13, color: 'var(--inkSoft)' }}>
                                                {selectedUser.id + " - " + selectedUser.fullname}
                                            </span>
                                        </div>
                                        <button
                                            type="button"
                                            className="textAction"
                                            onClick={() => setSelectedUser(null)}
                                        >
                                            Đóng ✕
                                        </button>
                                    </div>
                                    <div className="productFormSections">
                                        <div className="formBlock">
                                            <div className="fieldGrid">
                                                <div className="formField span2">
                                                    <p>Tên người dùng: {selectedUser.fullname}</p>
                                                    <p>Email: {selectedUser.email}</p>
                                                    <p>Số điện thoại: {selectedUser.telephone}</p>
                                                    <p>Mật khẩu: {selectedUser.password}</p>
                                                    <p>Vai trò: {selectedUser.role}</p>
                                                </div>
                                            </div>
                                        </div>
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