export interface ProductColor {
    name: string
    hex: string
    image?: string
}

export interface ProductReview {
    id: string
    userName: string
    rating: number
    comment: string
    date: string
}

export interface ProductInterface {
    id: number
    name: string
    slug: string
    sku: string
    brand: string
    price: number
    originalPrice: number
    discountPercent: number
    images: string[]
    colors: ProductColor[]
    sizes: string[]
    inStock: boolean
    stock?: number
    isBestSeller: boolean
    isNewArrival: boolean
    category: string
    rating: number
    reviewCount: number
    description: string
    specs: Record<string, string>
    reviews?: ProductReview[]
}