import { useState, useEffect, type SyntheticEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { useAppSelector } from "../store/hooks.ts";
import { selectCartCount } from "../store/cartSlice.ts";
import { selectWishIds } from "../store/wishlistSlice.ts";
import { SVG } from "./SVG.tsx";
import { clearSession, getSession, type SessionAuth } from "./account/session.ts";
import { getRedirectPathByRole } from "./account/authentication.ts";

export default function PageHeader({ current }: { current?: string }) {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [isLoading, setIsLoading] = useState(false);
    const [session, setSession] = useState<SessionAuth | null>(() => getSession());
    const [keyword, setKeyword] = useState(searchParams.get("q") ?? "");
    const [suppressMega, setSuppressMega] = useState(false);
    const cartCount = useAppSelector(selectCartCount);
    const wishCount = useAppSelector(selectWishIds).length;
    const accountPath = session ? (session.user.role === "Admin" ? getRedirectPathByRole(session.user.role) : "/account") : "/login";

    const closeMegaMenu = () => {
        setSuppressMega(true);
        const navCheck = document.getElementById("navCheck") as HTMLInputElement | null;
        if (navCheck) navCheck.checked = false;
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
    };

    const handleLogout = () => {
        setIsLoading(true);
        setTimeout(() => {
            clearSession();
            setSession(null);
            navigate("/");
        }, 1000);
    };

    useEffect(() => {
        setKeyword(searchParams.get("q") ?? "");
        setSession(getSession());
    }, [searchParams]);

    const handleSearch = (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmed = keyword.trim();
        if (trimmed) {
            navigate(`/products?q=${encodeURIComponent(trimmed)}`);
        } else {
            navigate("/products");
        }
    };

    return (
        <>
            <SVG />
            <input type="checkbox" id="navCheck" className="navCheck" aria-label="Mở menu" />
            <header className="siteHeader">
                <div className="container mainbar">
                    <label htmlFor="navCheck" className="menuToggle" aria-label="Mở menu">
                        <svg className="icon iconLg" aria-hidden="true">
                            <use href="#iMenu" />
                        </svg>
                    </label>
                    <Link to="/" className="logo" aria-label="Valigo - trang chủ">
                        <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
                            <path
                                d="M15 11V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"
                                fill="none"
                                stroke="#12263A"
                                strokeWidth="2.6"
                                strokeLinecap="round"
                            />
                            <rect x="6" y="11" width="28" height="22" rx="6" fill="#12263A" />
                            <path
                                d="M14 15v14M20 15v14M26 15v14"
                                stroke="#3B5876"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                            <rect x="22" y="22" width="14" height="9" rx="2.5" fill="#FFC400" />
                        </svg>
                        <span className="logoText">Valigo</span>
                    </Link>
                    <form className="search" role="search" onSubmit={handleSearch}>
                        <label className="visuallyHidden" htmlFor="siteSearch">
                            Tìm sản phẩm
                        </label>
                        <input
                            id="siteSearch"
                            type="search"
                            autoComplete="off"
                            placeholder="Tìm kiếm sản phẩm..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                        <button type="submit" className="searchBtn" aria-label="Tìm kiếm">
                            <svg className="icon" aria-hidden="true">
                                <use href="#iSearch" />
                            </svg>
                        </button>
                    </form>
                    <div className="actions">
                        {session ? (
                            <>
                                <Link to={accountPath} className="action">
                                    <svg className="icon iconLg" aria-hidden="true">
                                        <use href="#iUser" />
                                    </svg>
                                    <span className="actionLabel">{session.user.fullname}</span>
                                </Link>
                                <Link to="/wishlist" className="action" aria-label={`Yêu thích, ${wishCount} sản phẩm`}>
                                    <span className="actionIcon">
                                        <svg className="icon iconLg" aria-hidden="true">
                                            <use href="#iHeart" />
                                        </svg>
                                        {wishCount > 0 && <span className="count">{wishCount}</span>}
                                    </span>
                                    <span className="actionLabel">Yêu thích</span>
                                </Link>
                                <Link to="/cart" className="action" aria-label={`Giỏ hàng, ${cartCount} sản phẩm`}>
                                    <span className="actionIcon">
                                        <svg className="icon iconLg" aria-hidden="true">
                                            <use href="#iBag" />
                                        </svg>
                                        {cartCount > 0 && <span className="count">{cartCount}</span>}
                                    </span>
                                    <span className="actionLabel">Giỏ hàng</span>
                                </Link>
                                <button
                                    type="button"
                                    className={`action ${isLoading ? "isLoading" : ""}`}
                                    onClick={handleLogout}
                                    style={{ color: "coral" }}
                                    aria-label="Đăng xuất"
                                >
                                    <svg className="icon iconLg" aria-hidden="true">
                                        <use href="#iUser" />
                                    </svg>
                                    <span className="actionLabel">
                                        {isLoading ? "Đang đăng xuất..." : "Đăng xuất"}
                                    </span>
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="action">
                                    <svg className="icon iconLg" aria-hidden="true">
                                        <use href="#iUser" />
                                    </svg>
                                    <span className="actionLabel">Đăng nhập</span>
                                </Link>
                                <Link to="/register" className="action" style={{ color: "coral" }}>
                                    <svg className="icon iconLg" aria-hidden="true">
                                        <use href="#iUser" />
                                    </svg>
                                    <span className="actionLabel">Đăng ký</span>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
                <nav className="mainnav" aria-label="Danh mục chính">
                    <div className="container">
                        <ul className="navList">
                            <li className="navItem">
                                <Link className="navLink" to="/" onClick={closeMegaMenu}>
                                    Trang chủ
                                </Link>
                            </li>
                            <li
                                className={`navItem ${suppressMega ? "isMegaClosed" : ""}`}
                                onMouseLeave={() => setSuppressMega(false)}
                            >
                                <Link
                                    className={current === "vali" ? "navLink isCurrent" : "navLink"}
                                    data-nav="vali"
                                    to="/products"
                                    onClick={closeMegaMenu}
                                >
                                    Sản phẩm
                                    <svg className="icon iconSm" aria-hidden="true">
                                        <use href="#iChevDown" />
                                    </svg>
                                </Link>
                                <div className="mega">
                                    <div className="container megaInner">
                                        <div className="megaCol">
                                            <p className="megaTitle">Chọn size</p>
                                            <ul>
                                                <li>
                                                    <Link to="/products?size=S" onClick={closeMegaMenu}>
                                                        S - 20" xách tay
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/products?size=M" onClick={closeMegaMenu}>
                                                        M - 24" ký gửi
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/products?size=L" onClick={closeMegaMenu}>
                                                        L - 28" cỡ lớn
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="megaCol">
                                            <p className="megaTitle">Chọn loại sản phẩm</p>
                                            <ul>
                                                <li>
                                                    <Link to="/products?category=vali-nhua" onClick={closeMegaMenu}>
                                                        Vali kéo nhựa
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/products?category=vali-vai" onClick={closeMegaMenu}>
                                                        Vali kéo vải
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/products?category=vali-size-trung" onClick={closeMegaMenu}>
                                                        Vali size trung
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/products?category=vali-size-dai" onClick={closeMegaMenu}>
                                                        Vali size đại
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/products?category=vali-tre-em" onClick={closeMegaMenu}>
                                                        Vali trẻ em
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="megaCol">
                                            <p className="megaTitle">Chọn thương hiệu</p>
                                            <ul>
                                                <li>
                                                    <Link to="/products?brand=HOL" onClick={closeMegaMenu}>
                                                        HOL
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/products?brand=Samsonite" onClick={closeMegaMenu}>
                                                        Samsonite
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/products?brand=American%20Tourister" onClick={closeMegaMenu}>
                                                        American Tourister
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/products?brand=Delsey" onClick={closeMegaMenu}>
                                                        Delsey
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/products?brand=Kamiliant" onClick={closeMegaMenu}>
                                                        Kamiliant
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </li>
                            <li className="navItem">
                                <Link className="navLink isHot" to="/products?promo=sale" onClick={closeMegaMenu}>
                                    Khuyến mại
                                </Link>
                            </li>
                            <li
                                className={`navItem ${suppressMega ? "isMegaClosed" : ""}`}
                                onMouseLeave={() => setSuppressMega(false)}
                            >
                                <Link className="navLink" to="/news" onClick={closeMegaMenu}>
                                    Thông tin
                                    <svg className="icon iconSm" aria-hidden="true">
                                        <use href="#iChevDown" />
                                    </svg>
                                </Link>
                                <div className="mega">
                                    <div className="container megaInner">
                                        <div className="megaCol">
                                            <p className="megaTitle">Thông tin</p>
                                            <ul>
                                                <li>
                                                    <Link to="/news" onClick={closeMegaMenu}>
                                                        Tin tức
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/aboutus" onClick={closeMegaMenu}>
                                                        Về chúng tôi
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/stores" onClick={closeMegaMenu}>
                                                        Hệ thống cửa hàng
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="megaCol">
                                            <p className="megaTitle">Chính sách</p>
                                            <ul>
                                                <li>
                                                    <Link to="/shippingPolicy" onClick={closeMegaMenu}>
                                                        Chính sách vận chuyển
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/warrantyPolicy" onClick={closeMegaMenu}>
                                                        Chính sách bảo hành
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/returnPolicy" onClick={closeMegaMenu}>
                                                        Chính sách đổi trả
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/paymentPolicy" onClick={closeMegaMenu}>
                                                        Chính sách thanh toán
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link to="/privacyPolicy" onClick={closeMegaMenu}>
                                                        Chính sách bảo mật
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </li>
                            {session?.user.role === "Admin" && (
                                <li className="navItem">
                                    <Link className="navLink" to="/admin/dashboard" onClick={closeMegaMenu}>
                                        Trở về Admin
                                    </Link>
                                </li>
                            )}
                        </ul>
                    </div>
                </nav>
            </header>
        </>
    );
}