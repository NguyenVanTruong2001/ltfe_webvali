import { memo, useState } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import type { ProductInterface } from "../dataset/Products.tsx";
import { formatPrice } from "../lib/productList/format.ts";
import { imageOfColor } from "../lib/productList/image.ts";
import { getSession } from "./account/session.ts";
import { useAppDispatch, useAppSelector } from "../store/hooks.ts";
import { selectCompareIds, toggleCompare } from "../store/compareSlice.ts";

interface ProductItemProps {
    product: ProductInterface;
    wished?: boolean;
    onToggleWish?: (id: number) => void;
}

function ProductItem({ product, wished = false, onToggleWish }: ProductItemProps) {
    const [activeColor, setActiveColor] = useState(product.colors[0]?.name);
    const session = getSession();
    const dispatch = useAppDispatch();
    const compareIds = useAppSelector(selectCompareIds);
    const isCompared = compareIds.includes(product.id);

    const hasDiscount = product.discountPercent > 0;
    const detailPath = `/products/${product.id}/${product.slug}`;

    return (
        <>
            <article className="card">
                <div className="cardMedia">
                    {hasDiscount && <span className="badgeSale">-{product.discountPercent}%</span>}
                    {session ? (
                        <button
                            type="button"
                            className={wished ? "wish isActive" : "wish"}
                            aria-label={wished ? "Bỏ khỏi yêu thích" : "Thêm vào yêu thích"}
                            aria-pressed={wished}
                            onClick={() => onToggleWish?.(product.id)}
                        >
                            <svg className="icon" aria-hidden="true">
                                <use href="#iHeart" />
                            </svg>
                        </button>
                    ) : null}
                    <Link to={detailPath} aria-label={`Xem ${product.name}`}>
                        <img className="cardImage" src={imageOfColor(product, activeColor)} alt={product.name} />
                    </Link>
                    <span className="quickHint">Xem nhanh</span>
                </div>
                <div className="cardBody">
                    <div className="swatches" role="group" aria-label="Chọn màu">
                        {product.colors.map((color) => (
                            <button
                                key={color.name}
                                type="button"
                                className={color.name === activeColor ? "swatch isActive" : "swatch"}
                                aria-pressed={color.name === activeColor}
                                onClick={() => setActiveColor(color.name)}
                                style={{ "--bodyColor": color.hex } as CSSProperties}
                                aria-label={color.name}
                            />
                        ))}
                    </div>
                    <h3 className="cardTitle">
                        <Link to={detailPath}>{product.name}</Link>
                    </h3>
                    <span className="stars">
                        <span
                            className="starsTrack"
                            role="img"
                            aria-label={`Đánh giá ${String(product.rating).replace(".", ",")} trên 5 sao`}
                        >
                            ★★★★★
                            <span
                                className="starsFill"
                                style={{ width: product.rating * 20 + "%" }}
                                aria-hidden="true"
                            >
                                ★★★★★
                            </span>
                        </span>
                        <span className="starsCount">({product.reviewCount})</span>
                    </span>
                    <p className="price">
                        <strong>{formatPrice(product.price)}</strong>
                        {hasDiscount && <s>{formatPrice(product.originalPrice)}</s>}
                    </p>
                    <div style={{ display: "flex", gap: "8px", marginTop: "auto" }}>
                        <Link to={detailPath} className="btn btnGhost cardBtn" style={{ flex: 1 }}>
                            Tùy chọn
                        </Link>
                        <button
                            type="button"
                            className={isCompared ? "btn btnPrimary cardBtn" : "btn btnGhost cardBtn"}
                            onClick={() => dispatch(toggleCompare(product.id))}
                            aria-pressed={isCompared}
                            title={isCompared ? "Bỏ khỏi danh sách so sánh" : "Thêm vào so sánh"}
                            style={{ paddingInline: "10px", whiteSpace: "nowrap" }}
                        >
                            {isCompared ? "✓ So sánh" : "+ So sánh"}
                        </button>
                    </div>
                </div>
            </article>
        </>
    );
}

export default memo(ProductItem);