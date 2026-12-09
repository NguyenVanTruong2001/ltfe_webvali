import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import type {PayloadAction} from '@reduxjs/toolkit'
import {fetchProducts} from '../services/productService.ts'
import type {ProductInterface} from '../dataset/Products.tsx'

export interface ProductsState {
    items: ProductInterface[]
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
    error: string | null
}

const initialState: ProductsState = {items: [], status: 'idle', error: null}

export const loadProducts = createAsyncThunk<ProductInterface[], void, {state: {products: ProductsState}}>(
    'products/load',
    (_arg, {signal}) => fetchProducts(signal),
    {
        condition: (_arg, {getState}) => ['idle', 'failed'].includes(getState().products.status),
    },
)

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        syncUpdatedProducts(state, action: PayloadAction<ProductInterface[]>) {
            for (const updated of action.payload) {
                const idx = state.items.findIndex((p) => Number(p.id) === Number(updated.id))
                if (idx !== -1) {
                    state.items[idx] = updated
                }
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadProducts.pending, (state) => {
                state.status = 'loading'
                state.error = null
            })
            .addCase(loadProducts.fulfilled, (state, action) => {
                state.status = 'succeeded'
                state.items = action.payload
            })
            .addCase(loadProducts.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.error.message ?? 'Không tải được sản phẩm'
            })
    },
})

export const {syncUpdatedProducts} = productsSlice.actions
export default productsSlice.reducer

type WithProducts = {products: ProductsState}

export const selectProducts = (state: WithProducts) => state.products.items
export const selectProductsStatus = (state: WithProducts) => state.products.status
export const selectProductsError = (state: WithProducts) => state.products.error

export const selectProductById = (state: WithProducts, id: number) =>
    state.products.items.find((product) => product.id === id)