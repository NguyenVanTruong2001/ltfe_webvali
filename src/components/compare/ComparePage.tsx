import { useMemo, useState } from "react";
import { Link } from "react-router";
import PageHeader from "../Page-Header.tsx";
import PageFooter from "../Page-Footer.tsx";
import type { ProductInterface } from "../../dataset/Products.tsx";
import {Products} from "../../dataset/Products.tsx";
import { useAppDispatch, useAppSelector } from "../../store/hooks.ts";
import {
    clearCompare,
    MAX_COMPARE_ITEMS,
    removeCompare,
    selectCompareIds,
    toggleCompare,
} from "../../store/compareSlice.ts";
import { formatPrice } from "../../lib/productList/format.ts";

const CATEGORY_LABELS: Record<string, string> = {
    "aluminum-frame": "Vali khung nhôm",
    "pp-plastic": "Vali nhựa PP",
    "pc-plastic": "Vali nhựa PC",
    fabric: "Vali vải",
};

interface CompareRow {
    key: string;
    label: string;
    getValue: (p: ProductInterface) => string;
}

const COMPARE_ROWS: CompareRow[] = [
    { key: "brand", label: "Thương hiệu", getValue: (p) => p.brand },
    { key: "category", label: "Dòng sản phẩm", getValue: (p) => CATEGORY_LABELS[p.category] ?? p.category },
    { key: "sizes", label: "Kích cỡ hỗ trợ", getValue: (p) => p.sizes.join(", ") },
    { key: "colors", label: "Màu sắc", getValue: (p) => p.colors.map((c) => c.name).join(", ") },
    { key: "material", label: "Chất liệu", getValue: (p) => p.specs.material ?? "Đang cập nhật" },
    { key: "weight", label: "Trọng lượng", getValue: (p) => p.specs.weight ?? "Đang cập nhật" },
    { key: "dimensions", label: "Kích thước", getValue: (p) => p.specs.dimensions ?? "Đang cập nhật" },
    { key: "capacity", label: "Dung tích", getValue: (p) => p.specs.capacity ?? "Đang cập nhật" },
    { key: "wheels", label: "Hệ thống bánh xe", getValue: (p) => p.specs.wheels ?? "Đang cập nhật" },
    { key: "lock", label: "Khóa bảo mật", getValue: (p) => p.specs.lock ?? "Đang cập nhật" },
    { key: "warranty", label: "Bảo hành", getValue: (p) => p.specs.warranty ?? "Đang cập nhật" },
    { key: "rating", label: "Đánh giá khách hàng", getValue: (p) => `${p.rating}/5 ★ (${p.reviewCount} lượt)` },
    { key: "stock", label: "Tình trạng", getValue: (p) => (p.inStock ? "Còn hàng" : "Tạm hết hàng") },
];

export default function ComparePage() {
    const allProducts: ProductInterface[] = Products;
    const dispatch = useAppDispatch();
    const compareIds = useAppSelector(selectCompareIds);
    const [onlyDiff, setOnlyDiff] = useState(false);

    const comparedProducts = useMemo(
        () =>
            compareIds
                .map((id) => allProducts.find((p) => p.id === id))
                .filter((p): p is ProductInterface => Boolean(p)),
        [compareIds, allProducts]
    );

    const visibleRows = useMemo(() => {
        if (!onlyDiff || comparedProducts.length < 2) return COMPARE_ROWS;
        return COMPARE_ROWS.filter((row) => {
            const values = comparedProducts.map((p) => row.getValue(p));
            return new Set(values).size > 1;
        });
    }, [onlyDiff, comparedProducts]);

    const suggestedProducts = useMemo(() => {
        const remaining = allProducts.filter((p) => !compareIds.includes(p.id));
        const activeCategories = new Set(comparedProducts.map((p) => p.category));

        const sameCategory = remaining.filter((p) => activeCategories.has(p.category));
        const others = remaining.filter((p) => !activeCategories.has(p.category));

        const shuffle = (list: ProductInterface[]) => [...list].sort(() => Math.random() - 0.5);

        return [...shuffle(sameCategory), ...shuffle(others)].slice(0, 4);
    }, [allProducts, compareIds, comparedProducts]);

    return (
        <>
            <PageHeader />
            <main id="noiDung" style={{ padding: "24px 0 48px" }}>
                <div className="container">
                    <nav className="breadcrumb" aria-label="Đường dẫn">
                        <ol>
                            <li><Link to="/">Trang chủ</Link></li>
                            <li><Link to="/products">Sản phẩm</Link></li>
                            <li aria-current="page">So sánh sản phẩm</li>
                        </ol>
                    </nav>

                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "12px",
                            marginBottom: "20px",
                        }}
                    >
                        <div>
                            <h1 style={{ margin: 0, color: "#12263A" }}>So sánh sản phẩm</h1>
                            <p style={{ margin: "4px 0 0", color: "#64748B" }}>
                                Đối chiếu trực tiếp thông số kỹ thuật tối đa {MAX_COMPARE_ITEMS} mẫu vali cùng lúc.
                            </p>
                        </div>

                        {comparedProducts.length > 0 && (
                            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                                <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                                    <input
                                        type="checkbox"
                                        checked={onlyDiff}
                                        onChange={(e) => setOnlyDiff(e.target.checked)}
                                    />
                                    <span>Chỉ hiện điểm khác biệt</span>
                                </label>
                                <button
                                    type="button"
                                    className="btn btnGhost"
                                    onClick={() => dispatch(clearCompare())}
                                >
                                    Xóa tất cả
                                </button>
                            </div>
                        )}
                    </div>

                    {comparedProducts.length === 0 ? (
                        <div
                            style={{
                                textAlign: "center",
                                padding: "48px 20px",
                                backgroundColor: "#F8FAFC",
                                borderRadius: "12px",
                                border: "1px dashed #CBD5E1",
                            }}
                        >
                            <h2 style={{ color: "#12263A", marginBottom: "8px" }}>Chưa có sản phẩm nào để so sánh</h2>
                            <p style={{ color: "#64748B", marginBottom: "20px" }}>
                                Hãy bấm nút "+ So sánh" trên các thẻ sản phẩm để thêm tối đa {MAX_COMPARE_ITEMS} mẫu vali vào bảng đối chiếu.
                            </p>
                            <Link to="/products" className="btn btnPrimary">
                                Khám phá danh sách vali
                            </Link>
                        </div>
                    ) : (
                        <div style={{ overflowX: "auto", border: "1px solid #E2E8F0", borderRadius: "12px" }}>
                            <table
                                style={{
                                    width: "100%",
                                    borderCollapse: "collapse",
                                    backgroundColor: "#ffffff",
                                    minWidth: "680px",
                                }}
                            >
                                <thead>
                                <tr>
                                    <th
                                        style={{
                                            width: "210px",
                                            padding: "16px",
                                            textAlign: "left",
                                            backgroundColor: "#F8FAFC",
                                            borderBottom: "1px solid #E2E8F0",
                                            borderRight: "1px solid #E2E8F0",
                                            verticalAlign: "top",
                                            color: "#12263A",
                                        }}
                                    >
                                        Thông số kỹ thuật
                                    </th>
                                    {comparedProducts.map((product) => {
                                        const detailPath = `/products/${product.id}/${product.slug}`;
                                        return (
                                            <th
                                                key={product.id}
                                                style={{
                                                    padding: "16px",
                                                    textAlign: "center",
                                                    borderBottom: "1px solid #E2E8F0",
                                                    borderRight: "1px solid #E2E8F0",
                                                    verticalAlign: "top",
                                                    position: "relative",
                                                }}
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => dispatch(removeCompare(product.id))}
                                                    aria-label={`Bỏ ${product.name}`}
                                                    style={{
                                                        position: "absolute",
                                                        top: "10px",
                                                        right: "10px",
                                                        background: "#F1F5F9",
                                                        border: "none",
                                                        borderRadius: "50%",
                                                        width: "28px",
                                                        height: "28px",
                                                        cursor: "pointer",
                                                        fontWeight: 700,
                                                    }}
                                                >
                                                    ✕
                                                </button>
                                                <Link to={detailPath}>
                                                    <img
                                                        src={product.images[0]}
                                                        alt={product.name}
                                                        style={{
                                                            width: "140px",
                                                            height: "140px",
                                                            objectFit: "cover",
                                                            borderRadius: "8px",
                                                            margin: "0 auto 12px",
                                                            display: "block",
                                                        }}
                                                    />
                                                </Link>
                                                <h3 style={{ fontSize: "1rem", margin: "0 0 8px", color: "#12263A" }}>
                                                    <Link to={detailPath}>{product.name}</Link>
                                                </h3>
                                                <p style={{ margin: "0 0 12px" }}>
                                                    <strong style={{ color: "#D9381E", fontSize: "1.1rem" }}>
                                                        {formatPrice(product.price)}
                                                    </strong>
                                                    {product.discountPercent > 0 && (
                                                        <s style={{ marginLeft: "8px", color: "#94A3B8", fontSize: "0.88rem" }}>
                                                            {formatPrice(product.originalPrice)}
                                                        </s>
                                                    )}
                                                </p>
                                                <Link to={detailPath} className="btn btnPrimary">
                                                    Xem & Chọn mua
                                                </Link>
                                            </th>
                                        );
                                    })}
                                </tr>
                                </thead>
                                <tbody>
                                {visibleRows.map((row, idx) => (
                                    <tr
                                        key={row.key}
                                        style={{ backgroundColor: idx % 2 === 0 ? "#ffffff" : "#F8FAFC" }}
                                    >
                                        <th
                                            style={{
                                                padding: "14px 16px",
                                                textAlign: "left",
                                                fontWeight: 600,
                                                color: "#334155",
                                                borderBottom: "1px solid #E2E8F0",
                                                borderRight: "1px solid #E2E8F0",
                                            }}
                                        >
                                            {row.label}
                                        </th>
                                        {comparedProducts.map((product) => (
                                            <td
                                                key={product.id}
                                                style={{
                                                    padding: "14px 16px",
                                                    textAlign: "center",
                                                    color: "#1E293B",
                                                    borderBottom: "1px solid #E2E8F0",
                                                    borderRight: "1px solid #E2E8F0",
                                                }}
                                            >
                                                {row.getValue(product)}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {comparedProducts.length < MAX_COMPARE_ITEMS && suggestedProducts.length > 0 && (
                        <section style={{ marginTop: "36px" }}>
                            <h2 style={{ fontSize: "1.2rem", color: "#12263A", marginBottom: "14px" }}>
                                Gợi ý thêm sản phẩm để so sánh
                            </h2>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                                    gap: "16px",
                                }}
                            >
                                {suggestedProducts.map((item) => (
                                    <div
                                        key={item.id}
                                        style={{
                                            border: "1px solid #E2E8F0",
                                            borderRadius: "10px",
                                            padding: "12px",
                                            backgroundColor: "#ffffff",
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: "8px",
                                        }}
                                    >
                                        <img
                                            src={item.images[0]}
                                            alt={item.name}
                                            style={{ width: "100%", height: "140px", objectFit: "cover", borderRadius: "6px" }}
                                        />
                                        <strong style={{ fontSize: "0.92rem", color: "#12263A" }}>{item.name}</strong>
                                        <span style={{ color: "#D9381E", fontWeight: 600 }}>{formatPrice(item.price)}</span>
                                        <button
                                            type="button"
                                            className="btn btnGhost"
                                            style={{ marginTop: "auto" }}
                                            onClick={() => dispatch(toggleCompare(item.id))}
                                        >
                                            + Thêm vào so sánh
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </main>
            <PageFooter />
        </>
    );
}