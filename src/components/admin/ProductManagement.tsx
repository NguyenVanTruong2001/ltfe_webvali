import AdminPageHeader from "./AdminPage-Header.tsx";
import type {ProductInterface} from "../../dataset/Products.tsx";
import {useProducts} from "../../hooks/useProducts.ts";
import React, {useState} from "react";
import {formatPrice} from "../../lib/productList/format.ts";

const ALL_SIZES = ['S', 'M', 'L'];
const ALL_CATEGORY = {
    "suitchase-hard": "Vali khung nhôm",
    "suitcase-soft": "Vali nhựa PP",
    "travel-bag": "Vali nhựa PC",
    "accessory": "Vali vải",
};

export default function ProductManagement() {
    const {products} = useProducts();
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<ProductInterface>(null);
    const [editingProduct, setEditingProduct] = useState<Partial<ProductInterface> | null>(null);

    const filteredProducts = products.filter(
        (p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const openAddModal = () => {
        setEditingProduct({
            name: '',
            sku: '',
            brand: 'HOL',
            price: 1500000,
            originalPrice: 2000000,
            category: 'suitchase-hard',
            inStock: true,
            sizes: ['S', 'M', 'L'],
            colors: [{ name: 'Đen Thạch Anh', hex: '#1A1A1A' }],
            images: [
                'https://plus.unsplash.com/premium_photo-1684407616508-b9e82c8bc8a0?w=600&auto=format&fit=crop&q=60',
            ],
            description: '',
        });
        setIsModalOpen(true);
    };

    const openEditModal = (product: ProductInterface) => {
        setEditingProduct({ ...product });
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        if (!editingProduct?.name || !editingProduct?.sku) return;
        setIsModalOpen(false);
        setEditingProduct(null);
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
                                Quản lý sản phẩm
                            </h1>
                            <p className="pageSub">
                                Quản lý danh mục vali, đơn đặt hàng, tài khoản khách hàng và đánh giá sản phẩm.
                            </p>
                        </div>
                    </div>
                    <section className="panel">
                        <div className="panelHead">
                            <h2 className="panelTitle">Danh sách Sản phẩm ({filteredProducts.length})</h2>
                            <button type="button" className="btn btnPrimary" onClick={openAddModal}>
                                Thêm sản phẩm mới
                            </button>
                        </div>

                        <div className="adminToolbar">
                            <input
                                type="search"
                                className="adminSearchInput"
                                placeholder="Tìm theo tên vali, mã SKU, thương hiệu..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="adminTableWrap">
                            <table className="adminTable">
                                <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Ảnh</th>
                                    <th>Tên sản phẩm / Mã SKU</th>
                                    <th>Loại sản phẩm</th>
                                    <th>Thương hiệu</th>
                                    <th>Giá bán</th>
                                    <th>Trạng thái</th>
                                    <th>Thao tác</th>
                                </tr>
                                </thead>
                                <tbody>
                                {filteredProducts.map((product) => (
                                    <tr key={product.id}>
                                        <td>#{product.id}</td>
                                        <td>
                                            <img src={product.images[0]} alt={product.name} className="adminThumb" />
                                        </td>
                                        <td>
                                            <strong>{product.name}</strong>
                                            <div style={{ fontSize: 12, color: 'var(--inkSoft)' }}>
                                                SKU: {product.sku} | Size: {product.sizes.join(', ')}
                                            </div>
                                        </td>
                                        <td>{ALL_CATEGORY[product.category]}</td>
                                        <td>{product.brand}</td>
                                        <td>
                                            <strong>{formatPrice(product.price)}</strong>
                                            {product.originalPrice > product.price && (
                                                <div style={{ fontSize: 12, color: 'var(--inkFaint)', textDecoration: 'line-through' }}>
                                                    {formatPrice(product.originalPrice)}
                                                </div>
                                            )}
                                        </td>
                                        <td>
                                            <button
                                                type="button"
                                                className={`statusBadge ${product.inStock ? 'isDelivered' : 'isCancelled'}`}
                                                style={{ border: 0, cursor: 'pointer' }}
                                                title="Nhấn để đổi trạng thái kho"
                                            >
                                                {product.inStock ? 'Còn hàng' : 'Tạm hết'}
                                            </button>
                                        </td>
                                        <td>
                                            <div className="adminActionGroup">
                                                <button
                                                    onClick={() => setSelectedProduct(product)}
                                                    type="button"
                                                    className="btn btnPrimary btnSm"
                                                    style={{background: "lightblue"}}
                                                >
                                                    Chi tiết
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btnGhost btnSm"
                                                    onClick={() => openEditModal(product)}
                                                >
                                                    Sửa
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btnDanger btnSm"
                                                >
                                                    Xóa
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredProducts.length === 0 && (
                                    <tr>
                                        <td colSpan={7} style={{ textAlign: 'center', padding: 32, color: 'var(--inkSoft)' }}>
                                            Không tìm thấy sản phẩm nào phù hợp.
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>
                        </div>

                        {isModalOpen && editingProduct && (
                            <div className="adminModalBackdrop">
                                <div className="adminModal adminModalLg">
                                    <div className="adminModalHead">
                                        <div>
                                            <h3 className="panelTitle">
                                                {editingProduct.id
                                                    ? `Chỉnh sửa Sản phẩm #${editingProduct.id}`
                                                    : 'Thêm Sản phẩm mới'}
                                            </h3>
                                            <span style={{ fontSize: 13, color: 'var(--inkSoft)' }}>
                                                Cập nhật đầy đủ thông tin, biến thể màu/size, hình ảnh và thông số kỹ thuật
                                            </span>
                                        </div>
                                        <button
                                            type="button"
                                            className="btn btnDanger"
                                            onClick={() => setIsModalOpen(false)}
                                        >
                                            Đóng
                                        </button>
                                    </div>

                                    <form onSubmit={handleSubmit} className="productFormSections">
                                        <div className="formBlock">
                                            <h4 className="formBlockTitle">1. Thông tin cơ bản</h4>
                                            <div className="fieldGrid">
                                                <div className="formField span2">
                                                    <label>Tên sản phẩm <sup>*</sup></label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="VD: Vali Khung Nhôm Cao Cấp Horizon Titan"
                                                        value={editingProduct.name || ''}
                                                    />
                                                </div>

                                                <div className="formField">
                                                    <label>Slug (Đường dẫn URL) <sup>*</sup></label>
                                                    <input
                                                        type="text"
                                                        placeholder="vali-khung-nhom-horizon-titan"
                                                        value={editingProduct.slug || ''}
                                                        onChange={(e) =>
                                                            setEditingProduct({ ...editingProduct, slug: e.target.value })
                                                        }
                                                    />
                                                </div>

                                                <div className="formField">
                                                    <label>Mã SKU <sup>*</sup></label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="VD: HT-2026-BLK"
                                                        value={editingProduct.sku || ''}
                                                        onChange={(e) =>
                                                            setEditingProduct({ ...editingProduct, sku: e.target.value })
                                                        }
                                                    />
                                                </div>

                                                <div className="formField">
                                                    <label>Thương hiệu <sup>*</sup></label>
                                                    <select
                                                        value={editingProduct.brand || 'HOL'}
                                                        onChange={(e) =>
                                                            setEditingProduct({ ...editingProduct, brand: e.target.value })
                                                        }
                                                    >
                                                        <option value="HOL">HOL</option>
                                                        <option value="Pisani">Pisani</option>
                                                        <option value="Larita">Larita</option>
                                                        <option value="Bamozo">Bamozo</option>
                                                        <option value="Mr.Vui">Mr.Vui</option>
                                                    </select>
                                                </div>

                                                <div className="formField">
                                                    <label>Danh mục <sup>*</sup></label>
                                                    <select
                                                        value={editingProduct.category || 'suitchase-hard'}
                                                        onChange={(e) =>
                                                            setEditingProduct({ ...editingProduct, category: e.target.value })
                                                        }
                                                    >
                                                        <option value="suitchase-hard">Vali khung nhôm (suitchase-hard)</option>
                                                        <option value="suitcase-soft">Vali nhựa PP (suitcase-soft)</option>
                                                        <option value="travel-bag">Vali nhựa PC (travel-bag)</option>
                                                        <option value="accessory">Vali vải (accessory)</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="toggleRow">
                                                <label className="checkLine" style={{ marginTop: 0 }}>
                                                    <input
                                                        type="checkbox"
                                                        checked={Boolean(editingProduct.inStock)}
                                                        onChange={(e) =>
                                                            setEditingProduct({ ...editingProduct, inStock: e.target.checked })
                                                        }
                                                    />
                                                    <span>Còn hàng</span>
                                                </label>

                                                <label className="checkLine" style={{ marginTop: 0 }}>
                                                    <input
                                                        type="checkbox"
                                                        checked={Boolean(editingProduct.isBestSeller)}
                                                        onChange={(e) =>
                                                            setEditingProduct({
                                                                ...editingProduct,
                                                                isBestSeller: e.target.checked,
                                                            })
                                                        }
                                                    />
                                                    <span>Bán chạy (Best Seller)</span>
                                                </label>

                                                <label className="checkLine" style={{ marginTop: 0 }}>
                                                    <input
                                                        type="checkbox"
                                                        checked={Boolean(editingProduct.isNewArrival)}
                                                        onChange={(e) =>
                                                            setEditingProduct({
                                                                ...editingProduct,
                                                                isNewArrival: e.target.checked,
                                                            })
                                                        }
                                                    />
                                                    <span>Hàng mới (New Arrival)</span>
                                                </label>
                                            </div>
                                        </div>

                                        <div className="formBlock">
                                            <h4 className="formBlockTitle">2. Giá bán & Khuyến mãi</h4>
                                            <div className="fieldGrid">
                                                <div className="formField">
                                                    <label>Giá bán (VNĐ) <sup>*</sup></label>
                                                    <input
                                                        type="number"
                                                        required
                                                        min={1000000}
                                                        step={1000}
                                                        value={editingProduct.price ?? 0}
                                                        onChange={(e) =>
                                                            setEditingProduct({
                                                                ...editingProduct,
                                                                price: Number(e.target.value),
                                                            })
                                                        }
                                                    />
                                                </div>

                                                <div className="formField">
                                                    <label>Giá gốc / Giá niêm yết (VNĐ) <sup>*</sup></label>
                                                    <input
                                                        type="number"
                                                        min={1000000}
                                                        step={1000}
                                                        value={editingProduct.originalPrice ?? 0}
                                                        onChange={(e) =>
                                                            setEditingProduct({
                                                                ...editingProduct,
                                                                originalPrice: Number(e.target.value),
                                                            })
                                                        }
                                                    />
                                                </div>
                                            </div>
                                            <div style={{ marginTop: 10, fontSize: 13, color: 'var(--inkSoft)' }}>
                                                Phần trăm giảm giá tự động tính:{' '}
                                                <strong style={{ color: 'var(--coral)' }}>-{Math.round(100 - editingProduct.price * 100 / editingProduct.originalPrice)}%</strong>
                                            </div>
                                        </div>

                                        <div className="formBlock">
                                            <h4 className="formBlockTitle">3. Kích thước & Màu sắc</h4>

                                            <div className="formField" style={{ marginBottom: 16 }}>
                                                <label>Kích thước sản phẩm (Sizes) <sup>*</sup></label>
                                                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
                                                    {ALL_SIZES.map((sz) => {
                                                        const active = (editingProduct.sizes || []).includes(sz);
                                                        return (
                                                            <button
                                                                key={sz}
                                                                type="button"
                                                                className={`chip ${active ? 'isActive' : ''}`}
                                                            >
                                                                Size {sz}
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>

                                            <div className="formField">
                                                <label>Màu sản phẩm <sup>*</sup></label>
                                                <div className="variantList">
                                                    {(editingProduct.colors || []).map((col, idx) => (
                                                        <div key={idx} className="variantRow">
                                                            <input
                                                                type="color"
                                                                value={col.hex}
                                                                title="Chọn mã màu"
                                                                style={{ width: 42, height: 38, padding: 2, cursor: 'pointer' }}
                                                            />
                                                            <input
                                                                type="text"
                                                                value={col.hex}
                                                                style={{ width: 105, height: 38, padding: '0 8px' }}
                                                            />
                                                            <input
                                                                type="text"
                                                                value={col.name}
                                                                placeholder="Tên màu"
                                                                style={{ flex: 1, minWidth: 130, height: 38, padding: '0 10px' }}
                                                            />
                                                            <button
                                                                type="button"
                                                                className="btn btnDanger btnSm"
                                                            >
                                                                Xóa
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="variantAddRow">
                                                    <input
                                                        type="color"
                                                        style={{ width: 42, height: 40, padding: 2, cursor: 'pointer' }}
                                                    />
                                                    <input
                                                        type="text"
                                                        className="adminSearchInput"
                                                        style={{ height: 40, flex: 1, minWidth: 160 }}
                                                        placeholder="Tên màu mới (VD: Xanh Rêu)..."
                                                    />
                                                    <button
                                                        type="button"
                                                        className="btn btnGhost btnSm"
                                                        style={{ height: 40 }}
                                                    >
                                                        Thêm màu
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="formBlock">
                                            <h4 className="formBlockTitle">
                                                4. Hình ảnh sản phẩm ({(editingProduct.images || []).length} ảnh)
                                            </h4>

                                            <div className="variantList">
                                                {(editingProduct.images || []).map((url, idx) => (
                                                    <div key={idx} className="variantRow">
                                                        <img
                                                            src={url}
                                                            alt={`Ảnh ${idx + 1}`}
                                                            className="adminThumb"
                                                            style={{ width: 42, height: 42 }}
                                                        />
                                                        <textarea
                                                            value={url}
                                                            placeholder="https://..."
                                                            style={{ flex: 1, minWidth: 160, padding: '0 10px' }}
                                                        />
                                                        {idx === 0 ? (
                                                            <span className="tag isDefault">Ảnh chính</span>
                                                        ) : (
                                                            <button
                                                                type="button"
                                                                className="btn btnGhost btnSm"
                                                            >
                                                                Đặt làm ảnh chính
                                                            </button>
                                                        )}
                                                        <button
                                                            type="button"
                                                            className="btn btnDanger btnSm"
                                                        >
                                                            Xóa
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="variantAddRow">
                                                <textarea
                                                    className="adminSearchInput"
                                                    style={{ height: 40, flex: 1 }}
                                                    placeholder="Dán link ảnh mới (https://...)..."
                                                />
                                                <button
                                                    type="button"
                                                    className="btn btnGhost btnSm"
                                                    style={{ height: 40 }}
                                                >
                                                    Thêm ảnh
                                                </button>
                                            </div>
                                        </div>

                                        <div className="formBlock">
                                            <h4 className="formBlockTitle">5. Thông số kỹ thuật & Mô tả chi tiết</h4>
                                            <div className="fieldGrid">
                                                <div className="formField span2">
                                                    <label>Chất liệu (material) <sup>*</sup></label>
                                                    <textarea value={editingProduct.specs?.material || ''}/>
                                                </div>

                                                <div className="formField">
                                                    <label>Trọng lượng (weight) <sup>*</sup></label>
                                                    <textarea
                                                        placeholder="VD: 3.8 kg (Size S)"
                                                        value={editingProduct.specs?.weight || ''}
                                                    />
                                                </div>

                                                <div className="formField">
                                                    <label>Kích thước đo (dimensions) <sup>*</sup></label>
                                                    <textarea
                                                        placeholder="VD: 55 x 36 x 23 cm"
                                                        value={editingProduct.specs?.dimensions || ''}
                                                    />
                                                </div>

                                                <div className="formField">
                                                    <label>Dung tích (capacity) <sup>*</sup></label>
                                                    <textarea
                                                        placeholder="VD: 42 Lít"
                                                        value={editingProduct.specs?.capacity || ''}
                                                    />
                                                </div>

                                                <div className="formField">
                                                    <label>Bánh xe (wheels) <sup>*</sup></label>
                                                    <textarea
                                                        placeholder="VD: 8 Bánh xe xoay 360 độ"
                                                        value={editingProduct.specs?.wheels || ''}
                                                    />
                                                </div>

                                                <div className="formField">
                                                    <label>Hệ thống khóa (lock) <sup>*</sup></label>
                                                    <textarea
                                                        placeholder="VD: Khóa mã số TSA"
                                                        value={editingProduct.specs?.lock || ''}
                                                    />
                                                </div>

                                                <div className="formField">
                                                    <label>Bảo hành (warranty) <sup>*</sup></label>
                                                    <textarea
                                                        placeholder="VD: 10 năm chính hãng"
                                                        value={editingProduct.specs?.warranty || ''}
                                                    />
                                                </div>

                                                <div className="formField span2">
                                                    <label>Mô tả sản phẩm (description) <sup>*</sup></label>
                                                    <textarea
                                                        rows={4}
                                                        placeholder="Mô tả chi tiết tính năng, chất liệu, công dụng của vali..."
                                                        value={editingProduct.description || ''}
                                                        onChange={(e) =>
                                                            setEditingProduct({ ...editingProduct, description: e.target.value })
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="formActions">
                                            <button
                                                type="button"
                                                className="btn btnGhost"
                                                onClick={() => setIsModalOpen(false)}
                                            >
                                                Hủy
                                            </button>
                                            <button type="submit" className="btn btnPrimary">
                                                {editingProduct.id ? 'Lưu thay đổi' : 'Tạo'}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        {selectedProduct && (
                            <div className="adminModalBackdrop">
                                <div className="adminModal adminModalLg">
                                    <div className="adminModalHead">
                                        <div>
                                            <h3 className="panelTitle">Thông tin sản phẩm</h3>
                                            <span style={{ fontSize: 13, color: 'var(--inkSoft)' }}>
                                                {selectedProduct.id + " - " + selectedProduct.name}
                                            </span>
                                        </div>
                                        <button
                                            type="button"
                                            className="btn btnDanger"
                                            onClick={() => setSelectedProduct(null)}
                                        >
                                            Đóng
                                        </button>
                                    </div>
                                    <div className="productFormSections">
                                        <div className="formBlock">
                                            <h4 className="formBlockTitle">1. Thông tin cơ bản</h4>
                                            <div className="fieldGrid">
                                                <div className="formField span2">
                                                    <p>Tên sản phẩm: {selectedProduct.name}</p>
                                                    <p>Slug (Đường dẫn URL): {selectedProduct.slug}</p>
                                                    <p>Mã SKU: {selectedProduct.sku}</p>
                                                    <p>Thương hiệu: {selectedProduct.brand}</p>
                                                    <p>Loại sản phẩm: {selectedProduct.category}</p>
                                                    <div className="toggleRow">
                                                        <p>Hàng mới: {selectedProduct.isNewArrival ? "true" : "false"}</p>
                                                        <p>Bán chạy: {selectedProduct.isBestSeller ? "true" : "false"}</p>
                                                        <p>Còn hàng: {selectedProduct.inStock ? "true" : "false"}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="formBlock">
                                            <h4 className="formBlockTitle">2. Giá bán & Khuyến mãi</h4>
                                            <div className="fieldGrid">
                                                <div className="formField span2">
                                                    <p>Giá gốc / giá niêm yết: {formatPrice(selectedProduct.originalPrice)}</p>
                                                    <p>Giá bán: {formatPrice(selectedProduct.price)}</p>
                                                    <p>Giảm giá: -{selectedProduct.discountPercent}%</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="formBlock">
                                            <h4 className="formBlockTitle">3. Kích thước & Màu sắc</h4>
                                            <div className="fieldGrid">
                                                <div className="formField span2">
                                                    <p>Kích thước: {selectedProduct.sizes.toString()}</p>
                                                    <p>Màu sắc: {selectedProduct.colors.map(value => value.name + " - " + value.hex + ", ")}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="formBlock">
                                            <h4 className="formBlockTitle">4. Hình ảnh sản phẩm</h4>
                                            <div className="fieldGrid">
                                                <div className="formField span2">
                                                    {selectedProduct.images.map(value =>
                                                        (<img key={value} src={value} alt={value}
                                                              style={{width: "20%"}} />))}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="formBlock">
                                            <h4 className="formBlockTitle">5. Thông số kỹ thuật & Mô tả chi tiết</h4>
                                            <div className="fieldGrid">
                                                <div className="formField span2">
                                                    <p>Chất liệu: {selectedProduct.specs.material}</p>
                                                    <p>Trọng lượng: {selectedProduct.specs.weight}</p>
                                                    <p>Kích thước: {selectedProduct.specs.dimensions}</p>
                                                    <p>Dung tích: {selectedProduct.specs.capacity}</p>
                                                    <p>Bánh xe: {selectedProduct.specs.wheels}</p>
                                                    <p>Hệ thống khóa: {selectedProduct.specs.lock}</p>
                                                    <p>Bảo hành: {selectedProduct.specs.warranty}</p>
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