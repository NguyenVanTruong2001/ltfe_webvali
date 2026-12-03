import type { ProductInterface } from "../../dataset/Products.tsx";
import { FILTER_GROUPS } from "./filterConfig.ts";
import type { FilterGroup, FilterOption, SortKey } from "./filterConfig.ts";

export type FilterState = Record<string, string[]>;

export interface ActiveFilter {
    groupKey: string;
    value: string;
    label: string;
}

const CATEGORY_SEARCH_LABELS: Record<string, string> = {
    "aluminum-frame": "vali khung nhôm",
    "pp-plastic": "vali nhựa pp",
    "pc-plastic": "vali nhựa pc",
    fabric: "vali vải",
};

export function normalizeText(str: string): string {
    return str
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .replace(/\s+/g, " ")
        .trim();
}

export function selectedOf(state: FilterState, group: FilterGroup): string[] {
    return state[group.key] ?? [];
}

export function isChecked(state: FilterState, group: FilterGroup, option: FilterOption): boolean {
    const selected = selectedOf(state, group);
    if (group.input === "radio" && option.value === "all") return selected.length === 0;
    return selected.includes(option.value);
}

function matchesGroup(product: ProductInterface, group: FilterGroup, selected: string[]): boolean {
    if (selected.length === 0) return true;
    return group.options.some((o) => selected.includes(o.value) && (o.test ? o.test(product) : true));
}

function matchesKeyword(product: ProductInterface, keyword?: string): boolean {
    const normalizedQuery = normalizeText(keyword ?? "");
    if (!normalizedQuery) return true;

    const searchableText = normalizeText(
        [
            product.name,
            product.brand,
            CATEGORY_SEARCH_LABELS[product.category] ?? product.category,
            product.specs?.material,
        ]
            .filter(Boolean)
            .join(" "),
    );

    const tokens = normalizedQuery.split(" ");
    return tokens.every((token) => searchableText.includes(token));
}

export function applyFilters(
    products: ProductInterface[],
    state: FilterState,
    skipKey?: string,
    keyword?: string,
): ProductInterface[] {
    return products.filter(
        (product) =>
            matchesKeyword(product, keyword) &&
            FILTER_GROUPS.every(
                (group) => group.key === skipKey || matchesGroup(product, group, selectedOf(state, group)),
            ),
    );
}

export function countOption(
    products: ProductInterface[],
    state: FilterState,
    group: FilterGroup,
    option: FilterOption,
    keyword?: string,
): number {
    const pool = applyFilters(products, state, group.key, keyword);
    return option.test ? pool.filter(option.test).length : pool.length;
}

export function toggleOption(state: FilterState, group: FilterGroup, value: string): FilterState {
    const selected = selectedOf(state, group);

    if (group.input === "radio") {
        const next = value === "all" || selected.includes(value) ? [] : [value];
        return { ...state, [group.key]: next };
    }

    const next = selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value];
    return { ...state, [group.key]: next };
}

export function removeOption(state: FilterState, groupKey: string, value: string): FilterState {
    return { ...state, [groupKey]: (state[groupKey] ?? []).filter((v) => v !== value) };
}

export function listActiveFilters(state: FilterState): ActiveFilter[] {
    return FILTER_GROUPS.flatMap((group) =>
        selectedOf(state, group).flatMap((value) => {
            const option = group.options.find((o) => o.value === value);
            return option ? [{ groupKey: group.key, value, label: chipLabel(group, option) }] : [];
        }),
    );
}

function chipLabel(group: FilterGroup, option: FilterOption): string {
    if (group.key === "size") return `Size ${option.value}`;
    if (group.key === "color") return `Màu ${option.label.toLowerCase()}`;
    return option.label;
}

const comparators: Record<SortKey, (a: ProductInterface, b: ProductInterface) => number> = {
    newest: (a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || b.id - a.id,
    bestseller: (a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.reviewCount - a.reviewCount,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    discount: (a, b) => b.discountPercent - a.discountPercent,
    rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
};

export function sortProducts(products: ProductInterface[], sort: SortKey): ProductInterface[] {
    return [...products].sort(comparators[sort]);
}