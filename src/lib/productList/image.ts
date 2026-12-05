import type {ProductInterface} from '../../dataset/Products.tsx'

export function imageOfColor(product: ProductInterface, colorName?: string): string {
    const color = product.colors.find((item) => item.name === colorName)
    return color?.image ?? product.images[0]
}

export function imageIndexOfColor(product: ProductInterface, colorName?: string): number {
    const index = product.images.indexOf(imageOfColor(product, colorName))
    return index < 0 ? 0 : index
}
