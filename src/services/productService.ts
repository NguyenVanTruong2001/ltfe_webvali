import axios from 'axios'
import type {ProductInterface} from '../dataset/Products.tsx'

const PRODUCTS_URL = '/products'
const DEFAULT_INITIAL_STOCK = 20
const rawURL = import.meta.env.VITE_API_URL || 'http://localhost:1080';
const http = axios.create({
    baseURL: rawURL,
});

export function getStaticDbUrl(): string {
    const base =
        import.meta.env.BASE_URL.endsWith('/')
        ? import.meta.env.BASE_URL
        : `${import.meta.env.BASE_URL}/`
    return `${base}db.json`
}

function normalizeProduct(product: ProductInterface): ProductInterface {
    return {
        ...product,
        id: Number(product.id),
        stock: resolveProductStock(product),
    }
}

export function resolveProductStock(product: Pick<ProductInterface, 'stock' | 'inStock'>): number {
    if (typeof product.stock === 'number' && Number.isFinite(product.stock)) {
        return Math.max(0, Math.floor(product.stock))
    }
    return product.inStock ? DEFAULT_INITIAL_STOCK : 0
}

async function fetchFromStaticDb(signal?: AbortSignal): Promise<ProductInterface[]> {
    const res = await fetch(getStaticDbUrl(), { signal, cache: 'no-store' });
    if (!res.ok) {
        throw new Error(`Không tải được ${getStaticDbUrl()} (HTTP ${res.status})`);
    }
    const data =
        (await res.json()) as { products?: ProductInterface[] } | ProductInterface[];
    const list = Array.isArray(data) ? data : data.products ?? [];
    return list.map(normalizeProduct);
}

export async function fetchProducts(signal?: AbortSignal): Promise<ProductInterface[]> {
    try {
        const response =
            await http.get<ProductInterface[]>(PRODUCTS_URL, {signal});
        return response.data.map(normalizeProduct);
    } catch (error) {
        if (axios.isCancel(error)) {
            throw error;
        }
        return fetchFromStaticDb(signal);
    }
}

export interface StockAdjustment {
    productId: number
    delta: number
}

export async function adjustProductsStock(adjustments: StockAdjustment[]): Promise<ProductInterface[]> {
    if (adjustments.length === 0) return []

    const grouped = new Map<number, number>()
    for (const {productId, delta} of adjustments) {
        if (!delta) continue
        grouped.set(productId, (grouped.get(productId) ?? 0) + delta)
    }

    if (grouped.size === 0) return []


    const currentProducts = await fetchProducts()
    const productMap = new Map<number, ProductInterface>(
        currentProducts.map((p) => [Number(p.id), p]),
    )

    for (const [productId, delta] of grouped.entries()) {
        const product = productMap.get(productId)
        if (!product) continue
        const currentStock = resolveProductStock(product)
        if (delta < 0 && currentStock + delta < 0) {
            throw new Error(
                `Sản phẩm "${product.name}" chỉ còn ${currentStock} sản phẩm trong kho, không đủ số lượng đặt.`,
            )
        }
    }

    const updatedProducts: ProductInterface[] = []
    for (const [productId, delta] of grouped.entries()) {
        const product = productMap.get(productId)
        if (!product) continue

        const currentStock = resolveProductStock(product)
        const nextStock = Math.max(0, currentStock + delta)
        const nextInStock = nextStock > 0

        try {
            const res =
                await http.patch<ProductInterface>(`${PRODUCTS_URL}/${productId}`, {
                    stock: nextStock,
                    inStock: nextInStock,
                });

            updatedProducts.push({
                ...product,
                ...res.data,
                id: Number(product.id),
                stock: nextStock,
                inStock: nextInStock,
            })
        } catch {
            updatedProducts.push({
                ...product,
                stock: nextStock,
                inStock: nextInStock,
            })
        }
    }

    return updatedProducts
}
