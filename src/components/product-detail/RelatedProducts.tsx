import {useCallback} from "react";
import {Link} from "react-router";
import ProductItem from "../Product-Item.tsx";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {selectProducts} from "../../store/productsSlice.ts";
import {selectWishIds, toggleWish} from "../../store/wishlistSlice.ts";
import type {ProductInterface} from "../../dataset/Products.tsx";

const RELATED_LIMIT = 4;

export default function RelatedProducts({product}: {product: ProductInterface}) {
    const dispatch = useAppDispatch();
    const products = useAppSelector(selectProducts);
    const wishIds = useAppSelector(selectWishIds);
    const onToggleWish = useCallback((id: number) => dispatch(toggleWish(id)), [dispatch]);
    const related = products
        .filter((item) => item.id !== product.id && item.category === product.category)
        .slice(0, RELATED_LIMIT);

    if (related.length === 0) return null;

    return (
        <section className="related" aria-labelledby="relatedTitle">
            <div className="sectionHead">
                <h2 id="relatedTitle" className="sectionTitle">Sản phẩm liên quan</h2>
                <Link to="/products" className="textLink">Xem tất cả vali</Link>
            </div>
            <div className="grid">
                {related.map((item) => (
                    <ProductItem
                        product={item}
                        key={item.id}
                        wished={wishIds.includes(item.id)}
                        onToggleWish={onToggleWish}
                    />
                ))}
            </div>
        </section>
    );
}
