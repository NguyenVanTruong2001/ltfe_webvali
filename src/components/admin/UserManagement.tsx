import AdminPageHeader from "./AdminPage-Header.tsx";
import {type Role, type UsersInterface} from "../../dataset/Users.tsx";
import React, {useState} from "react";
import {getSession, REGISTER_STORAGE} from "../account/session.ts";
import {getAllUsers} from "../account/authentication.ts";

export default function UserManagement() {
    const currentUserId = getSession()?.user.id;
    const [selectedUser, setSelectedUser] = useState<UsersInterface | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [users, setUsers] = useState(() => {
        try {
            const saveUser = sessionStorage.getItem(REGISTER_STORAGE);
            if (saveUser) {
                const parsed = JSON.parse(saveUser);
                if (Array.isArray(parsed) && parsed.length > 0) return parsed;
            }
        } catch {}
        return getAllUsers();
    });
    const syncUsers = (updater: (prev: UsersInterface[]) => UsersInterface[]) => {
        setUsers((prev) => {
            const next = updater(prev);
            try {
                sessionStorage.setItem(REGISTER_STORAGE, JSON.stringify(next));
            } catch {}
            return next;
        });
    };
    const [editingUser, setEditingUser] = useState<Partial<UsersInterface> | null>(null);
    const filteredUsers = users.filter(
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

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editingUser) return;

        const trimmedFullname = (editingUser.fullname ?? "").trim();
        const trimmedEmail = (editingUser.email ?? "").trim();
        const trimmedTelephone = (editingUser.telephone ?? "").trim();
        const trimmedPassword = editingUser.password ?? "";
        const role: Role = editingUser.role === "Admin" ? "Admin" : "User";

        if (!trimmedFullname || !trimmedEmail || !trimmedTelephone) return;

        if (editingUser.id !== undefined) {
            syncUsers((prev) =>
                prev.map((u) => {
                    if (u.id !== editingUser.id) return u;
                    return {
                        ...u,
                        fullname: trimmedFullname,
                        email: trimmedEmail,
                        telephone: trimmedTelephone,
                        password: trimmedPassword.trim() ? trimmedPassword : u.password,
                        role: u.id === currentUserId ? u.role : role,
                    };
                })
            );

            if (selectedUser?.id === editingUser.id) {
                setSelectedUser((prev) =>
                    prev
                        ? {
                            ...prev,
                            fullname: trimmedFullname,
                            email: trimmedEmail,
                            telephone: trimmedTelephone,
                            password: trimmedPassword.trim() ? trimmedPassword : prev.password,
                            role: prev.id === currentUserId ? prev.role : role,
                        }
                        : null
                );
            }
        } else {
            if (!trimmedPassword.trim()) return;
            const nextId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
            const createdUser: UsersInterface = {
                id: nextId,
                fullname: trimmedFullname,
                email: trimmedEmail,
                telephone: trimmedTelephone,
                password: trimmedPassword,
                role,
            };
            syncUsers((prev) => [...prev, createdUser]);
        }

        setIsModalOpen(false);
    };

    const deleteUser = (user: UsersInterface) => {
        if (user.id === currentUserId) return;
        syncUsers((prev) => prev.filter((u) => u.id !== user.id));
        if (selectedUser?.id === user.id) {
            setSelectedUser(null);
        }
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
                                    <th>Vai trò</th>
                                    <th>Thao tác</th>
                                </tr>
                                </thead>
                                <tbody>
                                {filteredUsers.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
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
                                                    onClick={() => deleteUser(user)}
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
                                        <button type="button" className="btn btnDanger" onClick={() => setIsModalOpen(false)}>
                                            Đóng
                                        </button>
                                    </div>

                                    <form onSubmit={handleSubmit} className="fieldGrid">
                                        <div className="formField span2">
                                            <label>Họ và tên <sup>*</sup></label>
                                            <input
                                                type="text"
                                                required
                                                value={editingUser.fullname || ""}
                                                onChange={(e) => setEditingUser({ ...editingUser, fullname: e.target.value })}
                                            />
                                        </div>

                                        <div className="formField">
                                            <label>Email <sup>*</sup></label>
                                            <input
                                                type="email"
                                                required
                                                value={editingUser.email || ""}
                                                onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                                            />
                                        </div>

                                        <div className="formField">
                                            <label>Số điện thoại <sup>*</sup></label>
                                            <input
                                                type="tel"
                                                required
                                                value={editingUser.telephone || ""}
                                                onChange={(e) => setEditingUser({ ...editingUser, telephone: e.target.value })}
                                            />
                                        </div>

                                        <div className="formField">
                                            <label>Mật khẩu <sup>*</sup></label>
                                            <input
                                                type="password"
                                                required
                                                value={editingUser.password}
                                                onChange={(e) => setEditingUser({ ...editingUser, password: e.target.value })}
                                            />
                                        </div>

                                        <div className="formField">
                                            <label>Phân quyền <sup>*</sup></label>
                                            <select
                                                value={editingUser.role}
                                                onChange={(e) => {
                                                    setEditingUser({...editingUser, role: e.target.value as Role})
                                                }}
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
                                            <h3 className="panelTitle">Thông tin người dùng</h3>
                                            <span style={{ fontSize: 13, color: 'var(--inkSoft)' }}>
                                                {selectedUser.id + " - " + selectedUser.fullname}
                                            </span>
                                        </div>
                                        <button
                                            type="button"
                                            className="btn btnDanger"
                                            onClick={() => setSelectedUser(null)}
                                        >
                                            Đóng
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