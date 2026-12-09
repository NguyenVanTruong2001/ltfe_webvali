import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import {reviewEligibility} from '../lib/orders/eligibility.ts'
import type {ReviewEligibility} from '../lib/orders/eligibility.ts'
import {SEED_ORDERS} from '../lib/orders/seed.ts'
import {ordersApi} from '../services/ordersApi.ts'
import {adjustProductsStock} from '../services/productService.ts'
import {syncUpdatedProducts} from './productsSlice.ts'
import type {OrderInterface} from '../dataset/Orders.tsx'

export interface OrdersState {
    items: OrderInterface[]
    loading: boolean
    error: string | null
}

export const fetchOrders = createAsyncThunk('orders/fetchOrders', async () => {
    return await ordersApi.fetchOrders()
})

export const createOrderAsync = createAsyncThunk(
    'orders/createOrder',
    async (order: OrderInterface, {dispatch}) => {
        const adjustments = order.items.map((item) => ({
            productId: Number(item.productId),
            delta: -Math.abs(item.quantity),
        }))

        const updatedProducts = await adjustProductsStock(adjustments)
        if (updatedProducts.length > 0) {
            dispatch(syncUpdatedProducts(updatedProducts))
        }

        try {
            return await ordersApi.createOrder(order)
        } catch (err) {

            const rollback = adjustments.map((a) => ({productId: a.productId, delta: -a.delta}))
            const restored = await adjustProductsStock(rollback).catch(() => [])
            if (restored.length > 0) {
                dispatch(syncUpdatedProducts(restored))
            }
            throw err
        }
    },
)

export const cancelOrderAsync = createAsyncThunk(
    'orders/cancelOrder',
    async (code: string, {dispatch}) => {
        const cancelledOrder = await ordersApi.cancelOrder(code)

        const adjustments = cancelledOrder.items.map((item) => ({
            productId: Number(item.productId),
            delta: Math.abs(item.quantity),
        }))

        const updatedProducts = await adjustProductsStock(adjustments)
        if (updatedProducts.length > 0) {
            dispatch(syncUpdatedProducts(updatedProducts))
        }

        return cancelledOrder
    },
)

const ordersSlice = createSlice({
    name: 'orders',
    initialState: {
        items: SEED_ORDERS,
        loading: false,
        error: null,
    } as OrdersState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchOrders.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchOrders.fulfilled, (state, action) => {
                state.loading = false
                state.items = action.payload
            })
            .addCase(fetchOrders.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message ?? 'Lỗi tải danh sách đơn hàng'
            })
            .addCase(createOrderAsync.fulfilled, (state, action) => {
                state.items.unshift(action.payload)
            })
            .addCase(cancelOrderAsync.fulfilled, (state, action) => {
                const idx = state.items.findIndex((o) => o.code === action.payload.code)
                if (idx !== -1) {
                    state.items[idx] = action.payload
                }
            })
    },
})

export default ordersSlice.reducer

export const selectOrders = (state: {orders: OrdersState}) => state.orders.items
export const selectOrdersLoading = (state: {orders: OrdersState}) => state.orders.loading
export const selectOrderByCode = (state: {orders: OrdersState}, code: string | undefined) =>
    state.orders.items.find((o) => o.code === code)

export const selectReviewEligibility = (state: {orders: OrdersState}, productId: number): ReviewEligibility =>
    reviewEligibility(state.orders.items, productId)