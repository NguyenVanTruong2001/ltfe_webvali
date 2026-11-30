import {useMemo} from 'react'
import type {ProductInterface} from '../dataset/Products.tsx'
import {useAppSelector} from '../store/hooks.ts'
import {selectStoredReviews} from '../store/reviewsSlice.ts'
import {combineScore, mergeReviews} from '../lib/productReviews/merge.ts'

export function useProductReviews(product: ProductInterface) {
    const stored = useAppSelector(selectStoredReviews)
    const reviews = useMemo(() => mergeReviews(product, stored), [product, stored])
    const score = useMemo(() => combineScore(product, reviews), [product, reviews])
    return {reviews, rating: score.rating, count: score.count}
}
