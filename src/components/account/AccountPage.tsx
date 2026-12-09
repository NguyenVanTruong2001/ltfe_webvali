import {useEffect, useState} from "react";
import type {FormEvent} from "react";
import {Link, useNavigate} from "react-router";
import PageHeader from "../Page-Header.tsx";
import PageFooter from "../Page-Footer.tsx";
import {usersApi} from "../../services/usersApi.ts";
import type {UsersInterface} from "../../dataset/Users.tsx";
import {clearSession, getSession, saveSession} from "./session.ts";
import "./account.css";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^(0)\d{9}$/;
const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
const SERVER_ERROR = "Không kết nối được máy chủ. Hãy chắc chắn đã chạy `npm run api` (cổng 1080).";

type Tab = "profile" | "password";
type Status = { type: "ok" | "error"; text: string } | null;

function FieldError({id, text}: { id: string; text?: string }) {
    return (
        <p id={id} className="fieldError" hidden={!text}>
            <svg className="icon iconSm" aria-hidden="true"><use href="#iAlert"/></svg>
            <span>{text}</span>
        </p>
    );
}

export default function AccountPage() {
    const navigate = useNavigate();
    const session = getSession();
    const userId = session?.user.id;

    const [tab, setTab] = useState<Tab>("profile");
    const [user, setUser] = useState<UsersInterface | null>(null);
    const [loadError, setLoadError] = useState("");

    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
    const [profileStatus, setProfileStatus] = useState<Status>(null);
    const [savingProfile, setSavingProfile] = useState(false);

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({});
    const [passwordStatus, setPasswordStatus] = useState<Status>(null);
    const [savingPassword, setSavingPassword] = useState(false);
    const [showPasswords, setShowPasswords] = useState(false);

    useEffect(() => {
        document.title = "Tài khoản của tôi - Valigo";
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        usersApi.fetchUsers(controller.signal)
            .then((users) => {
                const found = users.find((u) => String(u.id) === String(userId));
                if (!found) {
                    setLoadError("Không tìm thấy tài khoản. Vui lòng đăng nhập lại.");
                    return;
                }
                setUser(found);
                setFullname(found.fullname);
                setEmail(found.email);
                setPhone(found.telephone);
            })
            .catch((err) => {
                if (err?.code !== "ERR_CANCELED") setLoadError(SERVER_ERROR);
            });
        return () => controller.abort();
    }, [userId]);

    const handleLogout = () => {
        clearSession();
        navigate("/");
    };

    const handleProfileSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!user || !session) return;
        const name = fullname.trim();
        const mail = email.trim().toLowerCase();
        const tel = phone.replace(/[\s.-]/g, "").trim();

        const errors: Record<string, string> = {};
        if (name.length < 2) errors.fullname = "Vui lòng nhập họ và tên.";
        if (!emailPattern.test(mail)) errors.email = "Email không hợp lệ.";
        if (!phonePattern.test(tel)) errors.phone = "Số điện thoại gồm 10 số, bắt đầu bằng 0.";
        setProfileErrors(errors);
        setProfileStatus(null);
        if (Object.keys(errors).length > 0) return;

        setSavingProfile(true);
        try {
            const users = await usersApi.fetchUsers();
            const others = users.filter((u) => String(u.id) !== String(user.id));
            if (others.some((u) => u.email.toLowerCase() === mail)) {
                setProfileErrors({email: "Email này đã được sử dụng cho tài khoản khác."});
                return;
            }
            if (others.some((u) => u.telephone === tel)) {
                setProfileErrors({phone: "Số điện thoại này đã được đăng ký."});
                return;
            }
            const saved = await usersApi.updateUser(user.id, {fullname: name, email: mail, telephone: tel});
            setUser(saved);
            saveSession({
                id: saved.id,
                fullname: saved.fullname,
                email: saved.email,
                telephone: saved.telephone,
                role: saved.role,
            }, session.remember);
            setProfileStatus({type: "ok", text: "Đã cập nhật thông tin tài khoản."});
        } catch {
            setProfileStatus({type: "error", text: SERVER_ERROR});
        } finally {
            setSavingProfile(false);
        }
    };

    const handlePasswordSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!user) return;
        const errors: Record<string, string> = {};
        if (!currentPassword) errors.current = "Vui lòng nhập mật khẩu hiện tại.";
        if (!passwordPattern.test(newPassword)) errors.next = "Mật khẩu tối thiểu 8 ký tự, gồm chữ và số.";
        else if (newPassword === currentPassword) errors.next = "Mật khẩu mới phải khác mật khẩu hiện tại.";
        if (confirmPassword !== newPassword) errors.confirm = "Mật khẩu nhập lại không khớp.";
        setPasswordErrors(errors);
        setPasswordStatus(null);
        if (Object.keys(errors).length > 0) return;

        setSavingPassword(true);
        try {
            // lấy lại bản ghi mới nhất để so sánh mật khẩu hiện tại
            const users = await usersApi.fetchUsers();
            const latest = users.find((u) => String(u.id) === String(user.id));
            if (!latest || latest.password !== currentPassword) {
                setPasswordErrors({current: "Mật khẩu hiện tại không chính xác."});
                return;
            }
            const saved = await usersApi.updateUser(user.id, {password: newPassword});
            setUser(saved);
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setPasswordStatus({type: "ok", text: "Đổi mật khẩu thành công."});
        } catch {
            setPasswordStatus({type: "error", text: SERVER_ERROR});
        } finally {
            setSavingPassword(false);
        }
    };

    const initial = (user?.fullname ?? session?.user.fullname ?? "?").trim().charAt(0).toUpperCase();
    const pwType = showPasswords ? "text" : "password";

    return (
        <>
            <PageHeader/>
            <main id="noiDung" className="account">
                <div className="container">
                    <nav className="crumbs" aria-label="Đường dẫn">
                        <Link to="/">Trang chủ</Link>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">Tài khoản</span>
                    </nav>

                    <h1 className="pageTitle">Tài khoản của tôi</h1>

                    {loadError && <p className="formStatus isError" role="alert">{loadError}</p>}

                    {!loadError && !user && <p role="status">Đang tải thông tin tài khoản...</p>}

                    {user && (
                        <div className="accountLayout">
                            <aside className="accountSide" aria-label="Menu tài khoản">
                                <div className="accountCard">
                                    <span className="accountAvatar" aria-hidden="true">{initial}</span>
                                    <div>
                                        <p className="accountName">{user.fullname}</p>
                                        <p className="accountMail">{user.email}</p>
                                        <span className="accountRole">{user.role === "Admin" ? "Quản trị viên" : "Khách hàng"}</span>
                                    </div>
                                </div>
                                <div className="accountMenu" role="tablist" aria-label="Thông tin tài khoản">
                                    <button type="button" role="tab" id="tabProfile" aria-controls="panelProfile"
                                            aria-selected={tab === "profile"}
                                            className={`accountMenuItem ${tab === "profile" ? "isActive" : ""}`}
                                            onClick={() => setTab("profile")}>Thông tin cá nhân
                                    </button>
                                    <button type="button" role="tab" id="tabPassword" aria-controls="panelPassword"
                                            aria-selected={tab === "password"}
                                            className={`accountMenuItem ${tab === "password" ? "isActive" : ""}`}
                                            onClick={() => setTab("password")}>Đổi mật khẩu
                                    </button>
                                </div>
                                <nav className="accountMenu" aria-label="Lối tắt">
                                    <Link to="/orders" className="accountMenuItem">Đơn hàng của tôi</Link>
                                    <Link to="/wishlist" className="accountMenuItem">Sản phẩm yêu thích</Link>
                                    {user.role === "Admin" &&
                                        <Link to="/admin/dashboard" className="accountMenuItem">Trang quản trị</Link>}
                                    <button type="button" className="accountMenuItem isDanger" onClick={handleLogout}>Đăng xuất
                                    </button>
                                </nav>
                            </aside>

                            <section className="accountPanel">
                                {tab === "profile" && (
                                    <div id="panelProfile" role="tabpanel" aria-labelledby="tabProfile">
                                        <h2 className="accountTitle">Thông tin cá nhân</h2>
                                        <form className="form" onSubmit={handleProfileSubmit} noValidate>
                                            {profileStatus && (
                                                <p className={`formStatus ${profileStatus.type === "error" ? "isError" : ""}`}
                                                   role="status" aria-live="polite">{profileStatus.text}</p>
                                            )}
                                            <div className="field">
                                                <label className="fieldLabel" htmlFor="accName">Họ và tên</label>
                                                <input id="accName" className="input" type="text" autoComplete="name"
                                                       value={fullname} aria-invalid={!!profileErrors.fullname}
                                                       aria-describedby="accNameError"
                                                       onChange={(e) => setFullname(e.target.value)}/>
                                                <FieldError id="accNameError" text={profileErrors.fullname}/>
                                            </div>
                                            <div className="fieldRow">
                                                <div className="field">
                                                    <label className="fieldLabel" htmlFor="accEmail">Email</label>
                                                    <input id="accEmail" className="input" type="email" autoComplete="email"
                                                           value={email} aria-invalid={!!profileErrors.email}
                                                           aria-describedby="accEmailError"
                                                           onChange={(e) => setEmail(e.target.value)}/>
                                                    <FieldError id="accEmailError" text={profileErrors.email}/>
                                                </div>
                                                <div className="field">
                                                    <label className="fieldLabel" htmlFor="accPhone">Số điện thoại</label>
                                                    <input id="accPhone" className="input" type="tel" autoComplete="tel"
                                                           value={phone} aria-invalid={!!profileErrors.phone}
                                                           aria-describedby="accPhoneError"
                                                           onChange={(e) => setPhone(e.target.value)}/>
                                                    <FieldError id="accPhoneError" text={profileErrors.phone}/>
                                                </div>
                                            </div>
                                            <div className="accountActions">
                                                <button type="submit" className="btn btnPrimary" disabled={savingProfile}>
                                                    {savingProfile ? "Đang lưu..." : "Lưu thay đổi"}
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                )}

                                {tab === "password" && (
                                    <div id="panelPassword" role="tabpanel" aria-labelledby="tabPassword">
                                        <h2 className="accountTitle">Đổi mật khẩu</h2>
                                        <form className="form" onSubmit={handlePasswordSubmit} noValidate>
                                            {passwordStatus && (
                                                <p className={`formStatus ${passwordStatus.type === "error" ? "isError" : ""}`}
                                                   role="status" aria-live="polite">{passwordStatus.text}</p>
                                            )}
                                            <div className="field">
                                                <label className="fieldLabel" htmlFor="accCurrent">Mật khẩu hiện tại</label>
                                                <input id="accCurrent" className="input" type={pwType}
                                                       autoComplete="current-password" value={currentPassword}
                                                       aria-invalid={!!passwordErrors.current}
                                                       aria-describedby="accCurrentError"
                                                       onChange={(e) => setCurrentPassword(e.target.value)}/>
                                                <FieldError id="accCurrentError" text={passwordErrors.current}/>
                                            </div>
                                            <div className="field">
                                                <label className="fieldLabel" htmlFor="accNew">Mật khẩu mới</label>
                                                <input id="accNew" className="input" type={pwType}
                                                       autoComplete="new-password" value={newPassword}
                                                       aria-invalid={!!passwordErrors.next}
                                                       aria-describedby="accNewError"
                                                       onChange={(e) => setNewPassword(e.target.value)}/>
                                                <FieldError id="accNewError" text={passwordErrors.next}/>
                                            </div>
                                            <div className="field">
                                                <label className="fieldLabel" htmlFor="accConfirm">Nhập lại mật khẩu mới</label>
                                                <input id="accConfirm" className="input" type={pwType}
                                                       autoComplete="new-password" value={confirmPassword}
                                                       aria-invalid={!!passwordErrors.confirm}
                                                       aria-describedby="accConfirmError"
                                                       onChange={(e) => setConfirmPassword(e.target.value)}/>
                                                <FieldError id="accConfirmError" text={passwordErrors.confirm}/>
                                            </div>
                                            <label className="accountCheck">
                                                <input type="checkbox" checked={showPasswords}
                                                       onChange={(e) => setShowPasswords(e.target.checked)}/>
                                                Hiện mật khẩu
                                            </label>
                                            <div className="accountActions">
                                                <button type="submit" className="btn btnPrimary" disabled={savingPassword}>
                                                    {savingPassword ? "Đang lưu..." : "Đổi mật khẩu"}
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                )}
                            </section>
                        </div>
                    )}
                </div>
            </main>
            <PageFooter/>
        </>
    );
}
