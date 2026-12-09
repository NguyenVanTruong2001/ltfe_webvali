import axios from 'axios'
import type {ProductInterface} from '../dataset/Products.tsx'

const PRODUCTS_URL = '/products'

const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:1080',
})

export async function fetchProducts(signal?: AbortSignal): Promise<ProductInterface[]> {
    const response = await http.get<ProductInterface[]>(PRODUCTS_URL, {signal})
    return response.data.map((product) => ({...product, id: Number(product.id)}))
}