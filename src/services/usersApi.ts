import axios from 'axios'
import type {UsersInterface} from '../dataset/Users.tsx'

const USERS_URL = '/users'

const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:1080',
})

// json-server tự sinh id chuỗi cho bản ghi mới; id số (dữ liệu seed) được giữ dạng số.
const toUser = (u: UsersInterface): UsersInterface => ({
    ...u,
    id: /^\d+$/.test(String(u.id)) ? Number(u.id) : u.id,
})

export const usersApi = {
    // GET /users
    async fetchUsers(signal?: AbortSignal): Promise<UsersInterface[]> {
        const res = await http.get<UsersInterface[]>(USERS_URL, {signal})
        return res.data.map(toUser)
    },

    // POST /users  (server tự sinh id)
    async createUser(data: Omit<UsersInterface, 'id'>): Promise<UsersInterface> {
        const res = await http.post<UsersInterface>(USERS_URL, data)
        return toUser(res.data)
    },

    // PATCH /users/:id
    async updateUser(id: number | string, data: Partial<Omit<UsersInterface, 'id'>>): Promise<UsersInterface> {
        const res = await http.patch<UsersInterface>(`${USERS_URL}/${id}`, data)
        return toUser(res.data)
    },

    // DELETE /users/:id
    async deleteUser(id: number | string): Promise<void> {
        await http.delete(`${USERS_URL}/${id}`)
    },
}
