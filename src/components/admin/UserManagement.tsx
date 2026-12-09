import AdminPageHeader from "./AdminPage-Header.tsx";
import {type Role, type UsersInterface} from "../../dataset/Users.tsx";
import React, {useEffect, useState} from "react";
import {getSession} from "../account/session.ts";
import {usersApi} from "../../services/usersApi.ts";

export default function UserManagement() {
    const currentUserId = getSession()?.user.id;
    const [selectedUser, setSelectedUser] = useState<UsersInterface | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [users, setUsers] = useState<UsersInterface[]>([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        usersApi.fetchUsers(controller.signal)
            .then(setUsers)
            .catch((err) => {
                if (!controller.signal.aborted && err?.code !== "ERR_CANCELED")
                    setError("Không tải được danh sách người dùng. Hãy chạy `npm run api`.");
            });
        return () => controller.abort();
    }, []);

    const runApi = async (action: () => Promise<void>): Promise<boolean> => {
        try {
            setError("");
            await action();
            return true;
        } catch {
            setError("Thao tác thất bại. Hãy kiểm tra json-server (`npm run api`).");
            return false;
        }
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

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editingUser) return;

        const trimmedFullname = (editingUser.fullname ?? "").trim();
        const trimmedEmail = (editingUser.email ?? "").trim();
        const trimmedTelephone = (editingUser.telephone ?? "").trim();
        const trimmedPassword = editingUser.password ?? "";
        const role: Role = editingUser.role === "Admin" ? "Admin" : "User";

        if (!trimmedFullname || !trimmedEmail || !trimmedTelephone) return;

        if (editingUser.id !== undefined) {
            const target = users.find((u) => u.id === editingUser.id);
            if (!target) return;
            const patch = {
                fullname: trimmedFullname,
                email: trimmedEmail,
                telephone: trimmedTelephone,
                password: trimmedPassword.trim() ? trimmedPassword : target.password,
                role: target.id === currentUserId ? target.role : role,
            };
            const ok = await runApi(async () => {
                const saved = await usersApi.updateUser(target.id, patch);
                setUsers((prev) => prev.map((u) => (u.id === saved.id ? saved : u)));
            });
            if (!ok) return;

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
            const ok = await runApi(async () => {
                const created = await usersApi.createUser({
                    fullname: trimmedFullname,
                    email: trimmedEmail,
                    telephone: trimmedTelephone,
                    password: trimmedPassword,
                    role,
                });
                setUsers((prev) => [...prev, created]);
            });
            if (!ok) return;
        }

        setIsModalOpen(false);
    };

    const deleteUser = async (user: UsersInterface) => {
        if (user.id === currentUserId) return;
        const ok = await runApi(async () => {
            await usersApi.deleteUser(user.id);
            setUsers((prev) => prev.filter((u) => u.id !== user.id));
        });
        if (!ok) return;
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
                    {error && <div role="alert" style={{ color: 'var(--coral)', margin: '8px 0' }}>{error}</div>}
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