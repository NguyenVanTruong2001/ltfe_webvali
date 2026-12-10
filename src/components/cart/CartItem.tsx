import {useEffect} from "react";
import {Link} from "react-router";
import {formatPrice} from "../../lib/productList/format.ts";
import {availableStockOf, isUnavailable, lineTotal, variantLabel} from "../../lib/cart/pricing.ts";
import {imageOfColor} from "../../lib/productList/image.ts";
import type {CartEntry} from "../../lib/cart/pricing.ts";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {removeFromCart, selectCartLines, setLineQuantity} from "../../store/cartSlice.ts";
import {selectWishIds, toggleWish} from "../../store/wishlistSlice.ts";
import CartQuantity from "./CartQuantity.tsx";

interface CartItemProps {
    entry: CartEntry
    onNotice: (message: string) => void
}

export default function CartItem({entry, onNotice}: CartItemProps) {
    const dispatch = useAppDispatch();
    const {line, product} = entry;
    const wished = useAppSelector((state) => product !== undefined && selectWishIds(state).includes(product.id));
    const cartLines = useAppSelector(selectCartLines);
    const name = product?.name ?? "sản phẩm không còn được bán";

    const totalProductStock = availableStockOf(product);
    // Số lượng cùng sản phẩm ở các biến thể khác trong giỏ
    const otherVariantsQty = product
        ? cartLines
            .filter((item) => item.productId === product.id && item.key !== line.key)
            .reduce((sum, item) => sum + item.quantity, 0)
        : 0;
    const maxForThisLine = Math.max(0, totalProductStock - otherVariantsQty);

    // Nếu số lượng trong giỏ đang lớn hơn tồn kho thực tế (do kho vừa giảm), tự động kìm lại
    useEffect(() => {
        if (!product || isUnavailable(entry)) return;
        if (maxForThisLine > 0 && line.quantity > maxForThisLine) {
            dispatch(setLineQuantity({key: line.key, quantity: maxForThisLine, maxStock: maxForThisLine}));
            onNotice(`Số lượng "${product.name}" đã được điều chỉnh còn ${maxForThisLine} theo tồn kho hiện tại.`);
        }
    }, [product, entry, line.key, line.quantity, maxForThisLine, dispatch, onNotice]);

    const handleRemove = () => {
        dispatch(removeFromCart(line.key));
        onNotice(`Đã xóa ${name} khỏi giỏ hàng.`);
    };

    const handleMoveToWishlist = () => {
        if (!product) return;
        if (!wished) dispatch(toggleWish(product.id));
        dispatch(removeFromCart(line.key));
        onNotice(`Đã chuyển ${product.name} vào yêu thích.`);
    };

    if (!product) {
        return (
            <li className="cartItem">
                <span className="cartThumb" aria-hidden="true"></span>
                <div className="cartInfo">
                    <h3 className="cartName">Sản phẩm không còn được bán</h3>
                    <p className="cartVariant">{variantLabel(line)}</p>
                    <div className="cartActions">
                        <button type="button" className="textAction" onClick={handleRemove}>Xóa</button>
                    </div>
                </div>
                <div className="cartQtyCell">
                    <span className="cartQtyText">{line.quantity}</span>
                </div>
                <p className="cartLineTotal">—</p>
            </li>
        );
    }

    const unavailable = isUnavailable(entry);
    const detailPath = `/products/${product.id}/${product.slug}`;
    const hasDiscount = product.discountPercent > 0;

    return (
        <li className={unavailable ? "cartItem isUnavailable" : "cartItem"}>
            <Link to={detailPath} className="cartThumb" aria-label={`Xem ${product.name}`}>
                <img className="cartPhoto" src={imageOfColor(product, line.color)} alt={product.name} />
            </Link>
            <div className="cartInfo">
                <h3 className="cartName">
                    <Link to={detailPath}>{product.name}</Link>
                </h3>
                <p className="cartVariant">{variantLabel(line)}</p>
                {unavailable ? (
                    <p className="cartUnavailable" role="status">Tạm hết hàng, sản phẩm này không được tính vào đơn.</p>
                ) : totalProductStock <= 5 && (
                    <p className="cartStockNote" style={{fontSize: "0.85rem", color: "#b45309"}}>
                        Chỉ còn {totalProductStock} sản phẩm trong kho
                    </p>
                )}
                <p className="cartUnitPrice">
                    <strong>{formatPrice(product.price)}</strong>
                    {hasDiscount && <s>{formatPrice(product.originalPrice)}</s>}
                </p>
                <div className="cartActions">
                    <button type="button" className="textAction" onClick={handleMoveToWishlist}>
                        Chuyển vào yêu thích
                    </button>
                    <button type="button" className="textAction" onClick={handleRemove}>Xóa</button>
                </div>
            </div>
            <div className="cartQtyCell">
                <CartQuantity
                    name={product.name}
                    quantity={line.quantity}
                    maxStock={maxForThisLine}
                    disabled={unavailable}
                    onChange={(quantity) =>
                        dispatch(setLineQuantity({key: line.key, quantity, maxStock: maxForThisLine}))
                    }
                />
            </div>
            <p className="cartLineTotal">{unavailable ? "—" : formatPrice(lineTotal(entry))}</p>
        </li>
    );
}