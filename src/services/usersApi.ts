import axios from 'axios'
import type {UsersInterface} from '../dataset/Users.tsx'
import {getStaticDbUrl} from "./productService.ts";

const USERS_URL = '/users'
const rawURL = import.meta.env.VITE_API_URL || "http://localhost:1080";
const http = axios.create({
    baseURL: rawURL,
})

// json-server tự sinh id chuỗi cho bản ghi mới; id số (dữ liệu seed) được giữ dạng số.
const toUser = (u: UsersInterface): UsersInterface => ({
    ...u,
    id: /^\d+$/.test(String(u.id)) ? Number(u.id) : u.id,
})

async function fetchFromStaticDb(signal?: AbortSignal): Promise<UsersInterface[]> {
    const res = await fetch(getStaticDbUrl(), { signal, cache: 'no-store' })
    if (!res.ok) {
        throw new Error(`Không tải được ${getStaticDbUrl()} (HTTP ${res.status})`)
    }
    const data = (await res.json()) as { users?: UsersInterface[] } | UsersInterface[]
    const list = Array.isArray(data) ? data : data.users ?? []
    return list.map(toUser)
}

export const usersApi = {
    // GET /users
    async fetchUsers(signal?: AbortSignal): Promise<UsersInterface[]> {
        try {
            const res = await http.get<UsersInterface[]>(USERS_URL, {signal})
            return res.data.map(toUser)
        } catch (e) {
            if (axios.isCancel(e)) throw e;
        }
        return fetchFromStaticDb(signal);
    },

    // POST /users  (server tự sinh id)
    async createUser(data: Omit<UsersInterface, 'id'>): Promise<UsersInterface> {
        try {
            const res = await http.post<UsersInterface>(USERS_URL, data)
            return toUser(res.data)
        } catch {
            return toUser({...data, id: Date.now()} as UsersInterface)
        }
    },

    // PATCH /users/:id
    async updateUser(id: number | string, data: Partial<Omit<UsersInterface, 'id'>>): Promise<UsersInterface> {
        try {
            const res = await http.patch<UsersInterface>(`${USERS_URL}/${id}`, data)
            return toUser(res.data)
        } catch {
            return toUser({id, ...data} as UsersInterface);
        }
    },

    // DELETE /users/:id
    async deleteUser(id: number | string): Promise<void> {
        try {await http.delete(`${USERS_URL}/${id}`)} catch {}
    },
}
