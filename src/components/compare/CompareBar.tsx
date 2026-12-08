import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import { useAppDispatch, useAppSelector } from "../../store/hooks.ts";
import {
    clearCompare,
    clearCompareNotice,
    MAX_COMPARE_ITEMS,
    removeCompare,
    selectCompareIds,
    selectCompareNotice,
} from "../../store/compareSlice.ts";
import {useProducts} from "../../hooks/useProducts.ts";
import { formatPrice } from "../../lib/productList/format.ts";

export default function CompareBar() {
    const location = useLocation();
    const dispatch = useAppDispatch();
    const compareIds = useAppSelector(selectCompareIds);
    const notice = useAppSelector(selectCompareNotice);
    const {products} = useProducts();

    useEffect(() => {
        if (!notice) return;
        const timer = window.setTimeout(() => dispatch(clearCompareNotice()), 3000);
        return () => window.clearTimeout(timer);
    }, [notice, dispatch]);

    if ((compareIds.length === 0 && !notice) || location.pathname === "/compare") {
        return null;
    }

    const selectedProducts = compareIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p));

    return (
        <aside
            aria-label="Khay so sánh sản phẩm"
            style={{
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 990,
                backgroundColor: "#ffffff",
                borderTop: "2px solid #12263A",
                boxShadow: "0 -6px 24px rgba(18, 38, 58, 0.14)",
                padding: "12px 0",
            }}
        >
            <div className="container">
                {notice && (
                    <div
                        role="status"
                        style={{
                            backgroundColor: "#FFF3CD",
                            color: "#856404",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            fontSize: "0.875rem",
                            fontWeight: 500,
                            marginBottom: "10px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <span>{notice}</span>
                        <button
                            type="button"
                            onClick={() => dispatch(clearCompareNotice())}
                            style={{ background: "none", border: "none", cursor: "pointer", fontWeight: 700 }}
                        >
                            ✕
                        </button>
                    </div>
                )}

                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", flex: 1 }}>
                        <strong style={{ color: "#12263A", fontSize: "0.95rem" }}>
                            So sánh ({selectedProducts.length}/{MAX_COMPARE_ITEMS}):
                        </strong>

                        {selectedProducts.map((item) => (
                            <div
                                key={item.id}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    backgroundColor: "#F4F6F9",
                                    border: "1px solid #DCE3EC",
                                    borderRadius: "8px",
                                    padding: "6px 10px",
                                    maxWidth: "240px",
                                }}
                            >
                                <img
                                    src={item.images[0]}
                                    alt={item.name}
                                    style={{ width: "38px", height: "38px", objectFit: "cover", borderRadius: "4px" }}
                                />
                                <div style={{ minWidth: 0, flex: 1 }}>
                                    <p
                                        style={{
                                            margin: 0,
                                            fontSize: "0.82rem",
                                            fontWeight: 600,
                                            color: "#12263A",
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                        }}
                                    >
                                        {item.name}
                                    </p>
                                    <span style={{ fontSize: "0.78rem", color: "#D9381E", fontWeight: 600 }}>
                                        {formatPrice(item.price)}
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    aria-label={`Xóa ${item.name} khỏi so sánh`}
                                    onClick={() => dispatch(removeCompare(item.id))}
                                    style={{
                                        background: "none",
                                        border: "none",
                                        color: "#64748B",
                                        cursor: "pointer",
                                        fontSize: "1rem",
                                        padding: "2px 4px",
                                    }}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <button
                            type="button"
                            className="btn btnGhost"
                            onClick={() => dispatch(clearCompare())}
                        >
                            Xóa tất cả
                        </button>
                        <Link
                            to="/compare"
                            className="btn btnPrimary"
                            aria-disabled={selectedProducts.length < 2}
                            onClick={(e) => {
                                if (selectedProducts.length < 2) e.preventDefault();
                            }}
                            style={
                                selectedProducts.length < 2
                                    ? { opacity: 0.55, cursor: "not-allowed" }
                                    : undefined
                            }
                        >
                            {selectedProducts.length < 2
                                ? "Chọn thêm 1 sản phẩm"
                                : `So sánh ngay (${selectedProducts.length})`}
                        </Link>
                    </div>
                </div>
            </div>
        </aside>
    );
}