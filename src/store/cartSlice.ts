import {createSlice} from '@reduxjs/toolkit'
import type {PayloadAction} from '@reduxjs/toolkit'
import {clampQuantity, MAX_QUANTITY, MIN_QUANTITY} from '../lib/productDetail/options.ts'
import {getSession} from '../components/account/session.ts'

const STORAGE_PREFIX = 'valigo:cart'

function getCartStorageKey(userId?: string | number): string {
    const id = userId ?? getSession()?.user.id
    return id ? `${STORAGE_PREFIX}:${id}` : `${STORAGE_PREFIX}:guest`
}

function clampWithStock(quantity: number, maxStock?: number): number {
    const upper = typeof maxStock === 'number' && maxStock >= MIN_QUANTITY
        ? Math.min(MAX_QUANTITY, Math.floor(maxStock))
        : MAX_QUANTITY
    return Math.min(upper, clampQuantity(quantity))
}

export interface CartLine {
    key: string
    productId: number
    color: string
    size: string
    quantity: number
}

export interface CartState {
    lines: CartLine[]
}

export interface AddToCartPayload {
    productId: number
    color: string
    size: string
    quantity: number
    maxStock?: number
}

export function lineKey({productId, color, size}: Omit<AddToCartPayload, 'quantity' | 'maxStock'>): string {
    return `${productId}|${color}|${size}`
}

function isCartLine(value: unknown): value is CartLine {
    if (typeof value !== 'object' || value === null) return false
    const line = value as Record<string, unknown>
    return typeof line.key === 'string'
        && typeof line.productId === 'number'
        && typeof line.color === 'string'
        && typeof line.size === 'string'
        && typeof line.quantity === 'number'
}

export function loadCart(userId?: string | number): CartLine[] {
    try {
        const key = getCartStorageKey(userId)
        const parsed: unknown = JSON.parse(window.localStorage.getItem(key) ?? '[]')
        return Array.isArray(parsed) ? parsed.filter(isCartLine) : []
    } catch {
        return []
    }
}

export function saveCart(lines: CartLine[], userId?: string | number): void {
    try {
        const key = getCartStorageKey(userId)
        window.localStorage.setItem(key, JSON.stringify(lines))
    } catch {
        return
    }
}

const cartSlice = createSlice({
    name: 'cart',
    initialState: {lines: loadCart()} as CartState,
    reducers: {
        addToCart(state, action: PayloadAction<AddToCartPayload>) {
            const {maxStock, ...itemData} = action.payload
            if (typeof maxStock === 'number' && maxStock <= 0) return

            const key = lineKey(itemData)
            const existing = state.lines.find((line) => line.key === key)
            if (existing) {
                existing.quantity = clampWithStock(existing.quantity + itemData.quantity, maxStock)
            } else {
                state.lines.push({
                    ...itemData,
                    key,
                    quantity: clampWithStock(itemData.quantity, maxStock),
                })
            }
            saveCart(state.lines)
        },
        setLineQuantity(state, action: PayloadAction<{key: string; quantity: number; maxStock?: number}>) {
            const line = state.lines.find((item) => item.key === action.payload.key)
            if (line) {
                line.quantity = clampWithStock(action.payload.quantity, action.payload.maxStock)
                saveCart(state.lines)
            }
        },
        removeFromCart(state, action: PayloadAction<string>) {
            state.lines = state.lines.filter((line) => line.key !== action.payload)
            saveCart(state.lines)
        },
        clearCart(state) {
            state.lines = []
            saveCart(state.lines)
        },
        reloadCart(state, action: PayloadAction<{userId?: string | number; mergeGuest?: boolean} | undefined>) {
            const userId = action.payload?.userId
            const userLines = loadCart(userId)

            if (userId && action.payload?.mergeGuest) {
                const guestLines = loadCart('guest')
                for (const gLine of guestLines) {
                    const existing = userLines.find((u) => u.key === gLine.key)
                    if (existing) {
                        existing.quantity = Math.min(MAX_QUANTITY, existing.quantity + gLine.quantity)
                    } else {
                        userLines.push({...gLine})
                    }
                }
                if (guestLines.length > 0) {
                    saveCart([], 'guest')
                }
            }

            state.lines = userLines
            saveCart(state.lines, userId)
        },
    },
})

export const {addToCart, setLineQuantity, removeFromCart, clearCart, reloadCart} = cartSlice.actions
export default cartSlice.reducer

type WithCart = {cart: CartState}

export const selectCartLines = (state: WithCart) => state.cart.lines
export const selectCartCount = (state: WithCart) =>
    state.cart.lines.reduce((total, line) => total + line.quantity, 0)