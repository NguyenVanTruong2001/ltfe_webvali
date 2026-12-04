import ProductItem from "./Product-Item.tsx";
import {useProducts} from "../hooks/useProducts.ts";
import {useAppDispatch, useAppSelector} from "../store/hooks.ts";
import {selectWishIds, toggleWish} from "../store/wishlistSlice.ts";
import {useCallback, useEffect, useMemo, useState} from "react";

interface ProductListProps {
    selectedCategory?: string;
    selectedSize?: string;
}

const SIZE_MAP: Record<string, string> = {
    '20"': "S",
    '24"': "M",
    '28"': "L",
};

const PAGE_SIZE = 8;

export default function ProductList({
                                        selectedCategory = "featured",
                                        selectedSize = "ALL",
                                    }: ProductListProps) {
    const wishIds = useAppSelector(selectWishIds);
    const dispatch = useAppDispatch();
    const onToggleWish = useCallback((id: number) => dispatch(toggleWish(id)), [dispatch]);
    const {products, status, error, reload} = useProducts();
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

    useEffect(() => {
        setVisibleCount(PAGE_SIZE);
    }, [selectedCategory, selectedSize]);

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchCategory =
                selectedCategory === "featured"
                    ? product.isBestSeller
                    : product.category === selectedCategory;

            const mappedSize = SIZE_MAP[selectedSize];
            const matchSize =
                selectedSize === "ALL" || (mappedSize ? product.sizes.includes(mappedSize) : true);

            return matchCategory && matchSize;
        });
    }, [products, selectedCategory, selectedSize]);

    if (status === "failed") {
        return (
            <div role="alert">
                <p>{error}</p>
                <button type="button" className="btn btnGhost" onClick={reload}>Thử lại</button>
            </div>
        );
    }

    if (status !== "succeeded") {
        return <p role="status">Đang tải sản phẩm...</p>;
    }

    const displayedProducts = filteredProducts.slice(0, visibleCount);
    const remainingCount = filteredProducts.length - displayedProducts.length;

    return (
        <>
            {displayedProducts.length === 0 ? (
                <p role="status">Không tìm thấy sản phẩm phù hợp với bộ lọc đã chọn.</p>
            ) : (
                <div className="grid" role="tabpanel">
                    {displayedProducts.map((product) => (
                        <ProductItem
                            product={product}
                            key={product.id}
                            wished={wishIds.includes(product.id)}
                            onToggleWish={onToggleWish}
                        />
                    ))}
                </div>
            )}

            {remainingCount > 0 && (
                <div className="gridMore">
                    <button
                        type="button"
                        className="btn btnGhost"
                        onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    >
                        Xem thêm {remainingCount} sản phẩm
                    </button>
                </div>
            )}
        </>
    );
}