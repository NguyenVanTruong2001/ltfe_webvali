import axios from 'axios'
import type {ProductInterface} from '../dataset/Products.tsx'

const PRODUCTS_URL = 'data/products.json'

const http = axios.create({baseURL: import.meta.env.BASE_URL})

export async function fetchProducts(signal?: AbortSignal): Promise<ProductInterface[]> {
    const response = await http.get<ProductInterface[]>(PRODUCTS_URL, {signal})
    return response.data
}
