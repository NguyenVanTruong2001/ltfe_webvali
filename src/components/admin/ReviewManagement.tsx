import AdminPageHeader from "./AdminPage-Header.tsx";
import {useState} from "react";
import {type ReviewInterface} from "./DashboardCharts.tsx";
import {getAllProducts} from "./ProductManagement.tsx";

export default function ReviewManagement() {
    const [searchTerm, setSearchTerm] = useState("");
    const [starFilter, setStarFilter] = useState(0);
    const [reviews, setReview] = useState(() => {
        const list: ReviewInterface[] = [];
        getAllProducts().forEach((p) => {
            p.reviews?.forEach((r, idx) => {
                list.push({
                    id: `${p.id}-${r.id}-${idx}`,
                    productId: p.id,
                    productName: p.name,
                    productSku: p.sku,
                    userName: r.userName,
                    rating: r.rating,
                    comment: r.comment,
                    date: r.date,
                });
            });
        });
        return list;
    });

    const filteredReviews = reviews.filter((r) => {
        const matchStar = starFilter === 0 || r.rating === starFilter;
        const matchQuery =
            r.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            r.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            r.comment.toLowerCase().includes(searchTerm.toLowerCase());
        return matchStar && matchQuery;
    });

    const deleteReview = (review: ReviewInterface) => {
        const product = getAllProducts().find((p) => p.id === review.productId);
        setReview((prevState) => prevState.filter(value => value.id !== review.id));
        if (product?.reviews)
            product.reviews = product.reviews.filter(
                (r) => `${product.id}-${r.id}-${product.reviews?.indexOf(r)}` !== review.id
            );
    }

    return (
        <>
            <AdminPageHeader />
            <div className="adminWrapper">
                <div className="container">
                    <div className="adminHeaderBar">
                        <div>
                            <span className="adminBadge">Hệ thống quản trị</span>
                            <h1 className="pageTitle" style={{ marginTop: 8 }}>
                                Quản lý đánh giá
                            </h1>
                            <p className="pageSub">
                                Quản lý danh mục vali, đơn đặt hàng, tài khoản khách hàng và đánh giá sản phẩm.
                            </p>
                        </div>
                    </div>
                    <section className="panel">
                        <div className="panelHead">
                            <h2 className="panelTitle">Đánh giá Sản phẩm ({filteredReviews.length})</h2>
                        </div>

                        <div className="adminToolbar">
                            <input
                                type="search"
                                className="adminSearchInput"
                                placeholder="Tìm tên sản phẩm, người đánh giá, nội dung..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />

                            <div className="starFilter">
                                {[0, 5, 4, 3, 2, 1].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        className={`starChip ${starFilter === star ? 'isActive' : ''}`}
                                        onClick={() => setStarFilter(star)}
                                    >
                                        {star === 0 ? 'Tất cả' : `${star} ★`}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <ul className="reviewList">
                            {filteredReviews.length === 0 ? (
                                <li className="reviewEmpty">
                                    Không có đánh giá nào khớp với bộ lọc hiện tại.
                                </li>
                            ) : (
                                <>
                                    {filteredReviews.map((review) => (
                                        <li key={review.id} className="reviewItem">
                                            <div className="avatar">{review.userName.charAt(0).toUpperCase()}</div>
                                            <div className="reviewBody" style={{ width: '100%' }}>
                                                <div className="reviewHead" style={{ width: '100%', justifyContent: 'space-between' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                                                        <strong>{review.userName}</strong>
                                                        <span style={{ color: '#f5a400', fontWeight: 700 }}>
                                                    {'★'.repeat(review.rating)}
                                                            {''.repeat(5 - review.rating)}
                                                </span>
                                                        <span className="reviewTag">{review.productName}</span>
                                                        <span className="reviewDate">{review.date}</span>
                                                    </div>

                                                    <div className="adminActionGroup">
                                                        <button
                                                            type="button"
                                                            className="btn btnDanger"
                                                            onClick={() => deleteReview(review)}
                                                        >
                                                            Xóa
                                                        </button>
                                                    </div>
                                                </div>
                                                <p className="reviewText">{review.comment}</p>
                                            </div>
                                        </li>
                                    ))}
                                </>
                            )}
                        </ul>
                    </section>
                </div>
            </div>
        </>
    )
}