import {Link} from "react-router";
import type {ProductInterface} from "../../dataset/Products.tsx";

export default function ReviewsBreadcrumb({product}: {product: ProductInterface}) {
    return (
        <nav className="breadcrumb" aria-label="Đường dẫn">
            <ol>
                <li>
                    <Link to="/">Trang chủ</Link>
                </li>
                <li>
                    <Link to="/products">Sản phẩm</Link>
                </li>
                <li>
                    <Link to={`/products/${product.id}/${product.slug}`}>{product.name}</Link>
                </li>
                <li aria-current="page">Đánh giá</li>
            </ol>
        </nav>
    );
}
