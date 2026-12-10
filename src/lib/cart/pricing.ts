import type {ProductInterface} from '../../dataset/Products.tsx'
import {resolveProductStock} from '../../services/productService.ts'
import type {CartLine} from '../../store/cartSlice.ts'

export interface CartEntry {
    line: CartLine
    product: ProductInterface | undefined
}

export function buildEntries(lines: CartLine[], products: ProductInterface[]): CartEntry[] {
    const byId = new Map(products.map((product) => [product.id, product]))
    return lines.map((line) => ({line, product: byId.get(line.productId)}))
}

export function availableStockOf(product: ProductInterface | undefined): number {
    if (!product) return 0
    return resolveProductStock(product)
}

export function isPurchasable(entry: CartEntry): boolean {
    if (!entry.product || !entry.product.inStock) return false
    const stock = availableStockOf(entry.product)
    return stock > 0 && entry.line.quantity <= stock
}

export function isUnavailable(entry: CartEntry): boolean {
    if (!entry.product) return false
    return !entry.product.inStock || availableStockOf(entry.product) <= 0
}

export function lineTotal(entry: CartEntry): number {
    return entry.product && entry.product.inStock && availableStockOf(entry.product) > 0
        ? entry.product.price * entry.line.quantity
        : 0
}

export function subtotalOf(entries: CartEntry[]): number {
    return entries.reduce((sum, entry) => sum + lineTotal(entry), 0)
}

export function totalQuantity(entries: CartEntry[]): number {
    return entries.reduce((sum, entry) => sum + entry.line.quantity, 0)
}

export function variantLabel(line: CartLine): string {
    return [line.color && `Màu: ${line.color}`, line.size && `Size: ${line.size}`].filter(Boolean).join(', ')
}

export function savingsOf(entries: CartEntry[]): number {
    return entries.reduce((sum, entry) => {
        if (!entry.product || !entry.product.inStock || availableStockOf(entry.product) <= 0) return sum
        return sum + Math.max(0, entry.product.originalPrice - entry.product.price) * entry.line.quantity
    }, 0)
}