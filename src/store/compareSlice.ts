import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { getSession } from "../components/account/session.ts";

const STORAGE_PREFIX = "valigo:compare";
export const MAX_COMPARE_ITEMS = 3;

function getCompareStorageKey(userId?: string | number): string {
    const id = userId ?? getSession()?.user.id;
    return id ? `${STORAGE_PREFIX}:${id}` : `${STORAGE_PREFIX}:guest`;
}

export interface CompareState {
    ids: number[];
    notice: string | null;
}

export function loadCompare(userId?: string | number): number[] {
    try {
        const key = getCompareStorageKey(userId);
        const parsed: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
        return Array.isArray(parsed)
            ? parsed.filter((id): id is number => typeof id === "number").slice(0, MAX_COMPARE_ITEMS)
            : [];
    } catch {
        return [];
    }
}

export function saveCompare(ids: number[], userId?: string | number): void {
    try {
        const key = getCompareStorageKey(userId);
        window.localStorage.setItem(key, JSON.stringify(ids));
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
                saveCompare(state.ids);
            } else if (state.ids.length >= MAX_COMPARE_ITEMS) {
                state.notice = `Chỉ có thể so sánh tối đa ${MAX_COMPARE_ITEMS} sản phẩm cùng lúc.`;
            } else {
                state.ids.push(id);
                state.notice = null;
                saveCompare(state.ids);
            }
        },
        removeCompare(state, action: PayloadAction<number>) {
            state.ids = state.ids.filter((item) => item !== action.payload);
            state.notice = null;
            saveCompare(state.ids);
        },
        clearCompare(state) {
            state.ids = [];
            state.notice = null;
            saveCompare(state.ids);
        },
        clearCompareNotice(state) {
            state.notice = null;
        },
        reloadCompare(state, action: PayloadAction<{ userId?: string | number } | undefined>) {
            const userId = action.payload?.userId;
            state.ids = loadCompare(userId);
            state.notice = null;
        },
    },
});

export const { toggleCompare, removeCompare, clearCompare, clearCompareNotice, reloadCompare } = compareSlice.actions;
export default compareSlice.reducer;

export const selectCompareIds = (state: { compare: CompareState }) => state.compare.ids;
export const selectCompareNotice = (state: { compare: CompareState }) => state.compare.notice;