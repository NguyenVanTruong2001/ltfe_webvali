import {useEffect, useState} from "react";
import {useNavigate} from "react-router";
import type {ProductInterface} from "../../dataset/Products.tsx";
import ProductBreadcrumb from "./ProductBreadcrumb.tsx";
import ProductGallery from "./ProductGallery.tsx";
import ProductInfo from "./ProductInfo.tsx";
import ProductOptions from "./ProductOptions.tsx";
import ProductBuyRow from "./ProductBuyRow.tsx";
import ProductBuyBar from "./ProductBuyBar.tsx";
import ProductTabs from "./ProductTabs.tsx";
import RelatedProducts from "./RelatedProducts.tsx";
import {useProductOptions} from "../../hooks/useProductOptions.ts";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {addToCart, selectCartLines} from "../../store/cartSlice.ts";
import {selectWishIds, toggleWish} from "../../store/wishlistSlice.ts";
import {getSession} from "../account/session.ts";
import {imageIndexOfColor} from "../../lib/productList/image.ts";
import {resolveProductStock} from "../../services/productService.ts";
import {MIN_QUANTITY} from "../../lib/productDetail/options.ts";

export default function ProductDetail({product}: {product: ProductInterface}) {
    const options = useProductOptions(product);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const session = getSession();
    const wished = useAppSelector((state) => selectWishIds(state).includes(product.id));
    const cartLines = useAppSelector(selectCartLines);
    const [notice, setNotice] = useState<string | null>(null);

    const maxStock = resolveProductStock(product);
    const effectivelyInStock = product.inStock && maxStock > 0;

    // Tổng số lượng sản phẩm này (mọi biến thể) đã có sẵn trong giỏ
    const inCartQuantity = cartLines
        .filter((line) => line.productId === product.id)
        .reduce((sum, line) => sum + line.quantity, 0);

    const remainingToAdd = Math.max(0, maxStock - inCartQuantity);

    // Tự động điều chỉnh nếu số lượng đang chọn vượt quá phần tồn kho còn lại
    useEffect(() => {
        if (remainingToAdd > 0 && options.quantity > remainingToAdd) {
            options.setQuantity(remainingToAdd);
        } else if (remainingToAdd === 0 && options.quantity !== MIN_QUANTITY) {
            options.setQuantity(MIN_QUANTITY);
        }
    }, [remainingToAdd, options]);

    const addCurrentToCart = () => {
        if (!effectivelyInStock || remainingToAdd <= 0) return false;
        const qtyToAdd = Math.min(options.quantity, remainingToAdd);
        dispatch(addToCart({
            productId: product.id,
            color: options.color,
            size: options.size,
            quantity: qtyToAdd,
            maxStock,
        }));
        return qtyToAdd;
    };

    const handleColorChange = (color: string) => {
        options.selectColor(color);
        options.selectImage(imageIndexOfColor(product, color));
    };

    const handleAddToCart = () => {
        const added = addCurrentToCart();
        if (!added) {
            setNotice(`Bạn đã thêm tối đa ${maxStock} sản phẩm hiện có trong kho vào giỏ hàng.`);
            return;
        }
        setNotice(`Đã thêm ${added} sản phẩm vào giỏ hàng.`);
    };

    const handleBuyNow = () => {
        if (remainingToAdd > 0) {
            addCurrentToCart();
        }
        navigate("/checkout");
    };

    return (
        <>
            <ProductBreadcrumb name={product.name} />
            <section className="detailTop" aria-labelledby="productTitle">
                <ProductGallery
                    images={product.images}
                    name={product.name}
                    discountPercent={product.discountPercent}
                    activeIndex={options.imageIndex}
                    onSelect={options.selectImage}
                />
                <ProductInfo product={product}>
                    <ProductOptions
                        colors={product.colors}
                        sizes={product.sizes}
                        color={options.color}
                        size={options.size}
                        onColorChange={handleColorChange}
                        onSizeChange={options.selectSize}
                    />
                    {session ? (
                        <ProductBuyRow
                            quantity={options.quantity}
                            inStock={effectivelyInStock}
                            maxStock={maxStock}
                            inCartQuantity={inCartQuantity}
                            wished={wished}
                            notice={notice}
                            onQuantityChange={options.setQuantity}
                            onAddToCart={handleAddToCart}
                            onBuyNow={handleBuyNow}
                            onToggleWish={() => dispatch(toggleWish(product.id))}
                        />
                    ) : (<></>)}
                </ProductInfo>
            </section>
            <ProductTabs product={product} />
            <RelatedProducts product={product} />
            <ProductBuyBar
                price={product.price}
                originalPrice={product.originalPrice}
                discountPercent={product.discountPercent}
                inStock={effectivelyInStock && remainingToAdd > 0}
                onAddToCart={handleAddToCart}
            />
        </>
    );
}