import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

const STORAGE_KEY = "valigo:compare";
export const MAX_COMPARE_ITEMS = 3;

export interface CompareState {
    ids: number[];
    notice: string | null;
}

export function loadCompare(): number[] {
    try {
        const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
        return Array.isArray(parsed)
            ? parsed.filter((id): id is number => typeof id === "number").slice(0, MAX_COMPARE_ITEMS)
            : [];
    } catch {
        return [];
    }
}

export function saveCompare(ids: number[]): void {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
        // Bỏ qua lỗi quota localStorage
    }
}

const compareSlice = createSlice({
    name: "compare",
    initialState: {
        ids: loadCompare(),
        notice: null,
    } as CompareState,
    reducers: {
        toggleCompare(state, action: PayloadAction<number>) {
            const id = action.payload;
            const index = state.ids.indexOf(id);
            if (index >= 0) {
                state.ids.splice(index, 1);
                state.notice = null;
            } else if (state.ids.length >= MAX_COMPARE_ITEMS) {
                state.notice = `Chỉ có thể so sánh tối đa ${MAX_COMPARE_ITEMS} sản phẩm cùng lúc.`;
            } else {
                state.ids.push(id);
                state.notice = null;
            }
        },
        removeCompare(state, action: PayloadAction<number>) {
            state.ids = state.ids.filter((item) => item !== action.payload);
            state.notice = null;
        },
        clearCompare(state) {
            state.ids = [];
            state.notice = null;
        },
        clearCompareNotice(state) {
            state.notice = null;
        },
    },
});

export const { toggleCompare, removeCompare, clearCompare, clearCompareNotice } = compareSlice.actions;
export default compareSlice.reducer;

export const selectCompareIds = (state: { compare: CompareState }) => state.compare.ids;
export const selectCompareNotice = (state: { compare: CompareState }) => state.compare.notice;
