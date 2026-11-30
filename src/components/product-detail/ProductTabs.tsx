import {useEffect} from "react";
import {Link, useLocation, useSearchParams} from "react-router";
import type {ProductInterface} from "../../dataset/Products.tsx";
import {parseTab, TABS} from "../../lib/productDetail/content.ts";
import {useProductReviews} from "../../hooks/useProductReviews.ts";
import DescriptionPanel from "./DescriptionPanel.tsx";
import SpecPanel from "./SpecPanel.tsx";
import ReviewPanel from "./ReviewPanel.tsx";
import WarrantyPanel from "./WarrantyPanel.tsx";

export default function ProductTabs({product}: {product: ProductInterface}) {
    const [searchParams] = useSearchParams();
    const {hash} = useLocation();
    const tab = parseTab(searchParams.get("tab"));
    const {count} = useProductReviews(product);

    useEffect(() => {
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({block: "start"});
    }, [hash, tab]);

    return (
        <section className="detailTabs" aria-label="Thông tin chi tiết">
            <div className="tabBar">
                {TABS.map((item) => (
                    <Link
                        key={item.key}
                        to={{search: item.key === "desc" ? "" : `?tab=${item.key}`}}
                        className={item.key === tab ? "tabLabel isActive" : "tabLabel"}
                        aria-current={item.key === tab ? "true" : undefined}
                    >
                        {item.key === "review" ? `${item.label} (${count})` : item.label}
                    </Link>
                ))}
            </div>
            {tab === "desc" && <DescriptionPanel product={product} />}
            {tab === "spec" && <SpecPanel product={product} />}
            {tab === "review" && <ReviewPanel product={product} />}
            {tab === "warranty" && <WarrantyPanel />}
        </section>
    );
}
