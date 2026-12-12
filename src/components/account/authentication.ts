import type {Role, UsersInterface} from "../../dataset/Users.tsx";
import {usersApi} from "../../services/usersApi.ts";
import type {SessionAuth, SessionUser} from "./session.ts";
import {saveSession} from "./session.ts";


export interface LogInPayload {
    identifier: string;
    password: string;
    isRemembered: boolean
}

export interface RegisterPayload {
    fullname: string;
    email: string;
    phone: string;
    password: string;
    remember?: boolean;
}

export interface AuthResult {
    isSuccess: boolean;
    message?: string;
    session?: SessionAuth;
    redirection?: string;
}

const REDIRECT_MAP: Record<Role, string> = {
    Admin: `${import.meta.env.BASE_URL}admin/dashboard`,
    User: `${import.meta.env.BASE_URL}`
};

export function getRedirectPathByRole(role?: Role) {
    return role ? REDIRECT_MAP[role] ?? `${import.meta.env.BASE_URL}` : `${import.meta.env.BASE_URL}`;
}

const SERVER_ERROR = "Không kết nối được máy chủ. Hãy chắc chắn đã chạy `npm run api` (cổng 1080).";

function toSessionUser(user: UsersInterface): SessionUser {
    return {
        id: user.id,
        fullname: user.fullname,
        telephone: user.telephone,
        email: user.email,
        role: user.role
    };
}

export async function logIn({identifier, password, isRemembered = false}: LogInPayload): Promise<AuthResult> {
    const cleanEmail = identifier.trim().toLowerCase();
    const cleanPhone = identifier.replace(/[\s.-]/g, "").trim();
    let allUsers: UsersInterface[];
    try {
        allUsers = await usersApi.fetchUsers();
    } catch {
        return {isSuccess: false, message: SERVER_ERROR};
    }
    const matchedUser = allUsers.find(
        (u) =>
            u.email.toLowerCase() === cleanEmail || u.telephone === cleanPhone
    );

    if (!matchedUser) {
        return {
            isSuccess: false,
            message: "Tài khoản không tồn tại trên hệ thống."
        }
    }

    if (matchedUser.password !== password) {
        return {
            isSuccess: false,
            message: "Mật khẩu không chính xác."
        }
    }

    const session = saveSession(toSessionUser(matchedUser), isRemembered);
    return {
        isSuccess: true,
        session: session,
        redirection: getRedirectPathByRole(matchedUser.role)
    };
}

export async function register({fullname, email, phone, password, remember = false}: RegisterPayload): Promise<AuthResult> {
    const cleanName = fullname.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.replace(/[\s.-]/g, "").trim();

    let allUsers: UsersInterface[];
    try {
        allUsers = await usersApi.fetchUsers();
    } catch {
        return {isSuccess: false, message: SERVER_ERROR};
    }

    const existedByEmail = allUsers.some((u) => u.email.toLowerCase() === cleanEmail);
    if (existedByEmail) {
        return {
            isSuccess: false,
            message: "Email này đã được sử dụng cho tài khoản khác.",
        };
    }

    const existedByPhone = allUsers.some((u) => u.telephone === cleanPhone);
    if (existedByPhone) {
        return {
            isSuccess: false,
            message: "Số điện thoại này đã được đăng ký.",
        };
    }

    let newUser: UsersInterface;
    try {
        newUser = await usersApi.createUser({
            fullname: cleanName,
            email: cleanEmail,
            telephone: cleanPhone,
            password,
            role: "User",
        });
    } catch {
        return {isSuccess: false, message: SERVER_ERROR};
    }

    const session = saveSession(toSessionUser(newUser), remember);

    return {
        isSuccess: true,
        session,
        redirection: getRedirectPathByRole(newUser.role),
    };
}