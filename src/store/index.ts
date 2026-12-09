import { configureStore } from '@reduxjs/toolkit'
import cartReducer, { reloadCart, saveCart } from './cartSlice.ts'
import compareReducer, { reloadCompare, saveCompare } from './compareSlice.ts'
import ordersReducer from './ordersSlice.ts'
import productsReducer from './productsSlice.ts'
import reviewsReducer, { saveHelpful, saveReviews } from './reviewsSlice.ts'
import voucherReducer, { saveVoucher } from './voucherSlice.ts'
import wishlistReducer, { reloadWishlist, saveWishlist } from './wishlistSlice.ts'
import { SESSION_CHANGE_EVENT } from '../components/account/session.ts'

export const store = configureStore({
    reducer: {
        products: productsReducer,
        wishlist: wishlistReducer,
        cart: cartReducer,
        reviews: reviewsReducer,
        orders: ordersReducer,
        voucher: voucherReducer,
        compare: compareReducer,
    },
})

function persistOnChange<T>(select: (state: ReturnType<typeof store.getState>) => T, save: (value: T) => void) {
    let saved = select(store.getState())
    store.subscribe(() => {
        const current = select(store.getState())
        if (current !== saved) {
            saved = current
            save(current)
        }
    })
}

persistOnChange((state) => state.wishlist.ids, saveWishlist)
persistOnChange((state) => state.cart.lines, saveCart)
persistOnChange((state) => state.voucher.code, saveVoucher)
persistOnChange((state) => state.reviews.items, saveReviews)
persistOnChange((state) => state.reviews.helpful, saveHelpful)
persistOnChange((state) => state.compare.ids, saveCompare)

if (typeof window !== 'undefined') {
    window.addEventListener(SESSION_CHANGE_EVENT, (event: Event) => {
        const customEvent = event as CustomEvent<{
            userId?: string | number
            mergeGuest?: boolean
        }>
        const { userId, mergeGuest } = customEvent.detail ?? {}
        store.dispatch(reloadCart({ userId, mergeGuest }))
        store.dispatch(reloadWishlist({ userId, mergeGuest }))
        store.dispatch(reloadCompare({ userId }))
    })
}

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch