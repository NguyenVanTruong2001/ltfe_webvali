import {createSlice} from '@reduxjs/toolkit'
import type {PayloadAction} from '@reduxjs/toolkit'
import {getSession} from '../components/account/session.ts'

const STORAGE_PREFIX = 'valigo:wishlist'

function getWishlistStorageKey(userId?: string | number): string {
    const id = userId ?? getSession()?.user.id
    return id ? `${STORAGE_PREFIX}:${id}` : `${STORAGE_PREFIX}:guest`
}

export interface WishlistState {
    ids: number[]
}

export function loadWishlist(userId?: string | number): number[] {
    try {
        const key = getWishlistStorageKey(userId)
        const parsed: unknown = JSON.parse(window.localStorage.getItem(key) ?? '[]')
        return Array.isArray(parsed) ? parsed.filter((id): id is number => typeof id === 'number') : []
    } catch {
        return []
    }
}

export function saveWishlist(ids: number[], userId?: string | number): void {
    try {
        const key = getWishlistStorageKey(userId)
        window.localStorage.setItem(key, JSON.stringify(ids))
    } catch {
    }
}

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: {ids: loadWishlist()} as WishlistState,
    reducers: {
        toggleWish(state, action: PayloadAction<number>) {
            const index = state.ids.indexOf(action.payload)
            if (index >= 0) state.ids.splice(index, 1)
            else state.ids.push(action.payload)
            saveWishlist(state.ids)
        },
        clearWishlist(state) {
            state.ids = []
            saveWishlist(state.ids)
        },
        reloadWishlist(state, action: PayloadAction<{userId?: string | number; mergeGuest?: boolean} | undefined>) {
            const userId = action.payload?.userId
            const userIds = loadWishlist(userId)

            if (userId && action.payload?.mergeGuest) {
                const guestIds = loadWishlist('guest')
                for (const id of guestIds) {
                    if (!userIds.includes(id)) userIds.push(id)
                }
                if (guestIds.length > 0) {
                    saveWishlist([], 'guest')
                }
            }

            state.ids = userIds
            saveWishlist(state.ids, userId)
        },
    },
})

export const {toggleWish, clearWishlist, reloadWishlist} = wishlistSlice.actions
export default wishlistSlice.reducer

export const selectWishIds = (state: {wishlist: WishlistState}) => state.wishlist.ids