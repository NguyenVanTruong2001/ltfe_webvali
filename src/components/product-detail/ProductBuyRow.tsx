import {Link} from "react-router";
import {MAX_QUANTITY, MIN_QUANTITY} from "../../lib/productDetail/options.ts";

interface ProductBuyRowProps {
    quantity: number
    inStock: boolean
    maxStock: number
    inCartQuantity?: number
    wished: boolean
    notice: string | null
    onQuantityChange: (quantity: number) => void
    onAddToCart: () => void
    onBuyNow: () => void
    onToggleWish: () => void
}

function Icon({id, className = "icon"}: {id: string, className?: string}) {
    return (
        <svg className={className} aria-hidden="true">
            <use href={`#${id}`} />
        </svg>
    );
}

export default function ProductBuyRow({
                                          quantity,
                                          inStock,
                                          maxStock,
                                          inCartQuantity = 0,
                                          wished,
                                          notice,
                                          onQuantityChange,
                                          onAddToCart,
                                          onBuyNow,
                                          onToggleWish,
                                      }: ProductBuyRowProps) {
    const remainingToAdd = Math.max(0, maxStock - inCartQuantity);
    const effectiveMax = Math.max(MIN_QUANTITY, Math.min(MAX_QUANTITY, remainingToAdd || maxStock));
    const canAddMore = inStock && remainingToAdd > 0;

    const handleInputChange = (rawValue: number) => {
        if (Number.isNaN(rawValue)) return;
        const clamped = Math.max(MIN_QUANTITY, Math.min(effectiveMax, Math.floor(rawValue)));
        onQuantityChange(clamped);
    };

    return (
        <>
            <p className="stockHint" style={{marginBottom: "0.75rem", fontSize: "0.9rem", color: "#4b5563"}}>
                {!inStock || maxStock <= 0 ? (
                    <strong style={{color: "#b91c1c"}}>Tạm hết hàng</strong>
                ) : (
                    <>
                        Còn <strong>{maxStock}</strong> sản phẩm trong kho
                        {inCartQuantity > 0 && ` (đã có ${inCartQuantity} trong giỏ hàng)`}
                    </>
                )}
            </p>
            <div className="buyRow">
                <div className="qtyBox">
                    <button
                        type="button"
                        aria-label="Giảm số lượng"
                        disabled={!canAddMore || quantity <= MIN_QUANTITY}
                        onClick={() => onQuantityChange(Math.max(MIN_QUANTITY, quantity - 1))}
                    >
                        <Icon id="iMinus" />
                    </button>
                    <input
                        type="number"
                        id="quantity"
                        name="quantity"
                        value={quantity}
                        min={MIN_QUANTITY}
                        max={effectiveMax}
                        disabled={!canAddMore}
                        aria-label="Số lượng"
                        onChange={(event) => handleInputChange(event.target.valueAsNumber)}
                    />
                    <button
                        type="button"
                        aria-label="Tăng số lượng"
                        disabled={!canAddMore || quantity >= effectiveMax}
                        onClick={() => onQuantityChange(Math.min(effectiveMax, quantity + 1))}
                    >
                        <Icon id="iPlus" />
                    </button>
                </div>
                <button
                    type="button"
                    className="btn btnPrimary addBtn"
                    disabled={!canAddMore}
                    onClick={onAddToCart}
                >
                    <Icon id="iBag" />
                    {!inStock || maxStock <= 0
                        ? "Hết hàng"
                        : remainingToAdd <= 0
                            ? "Đã đạt tối đa kho"
                            : "Thêm vào giỏ hàng"}
                </button>
                <button
                    type="button"
                    className={wished ? "wishBtn isActive" : "wishBtn"}
                    aria-label={wished ? "Bỏ khỏi yêu thích" : "Thêm vào yêu thích"}
                    aria-pressed={wished}
                    onClick={onToggleWish}
                >
                    <Icon id="iHeart" className="icon iconLg" />
                </button>
            </div>
            <button
                type="button"
                className="btn btnDark btnBlock"
                disabled={!inStock || maxStock <= 0}
                onClick={onBuyNow}
            >
                Mua ngay
            </button>
            <p className="addNotice" role="status">
                {notice}
                {notice && <> <Link to="/cart" className="textLink">Xem giỏ hàng</Link></>}
            </p>
        </>
    );
}