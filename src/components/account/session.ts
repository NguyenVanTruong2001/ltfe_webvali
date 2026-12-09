import type {Role} from "../../dataset/Users.tsx";

export interface SessionUser {
    id: number | string
    fullname: string
    email: string
    telephone: string
    role: Role
}

export interface SessionAuth {
    user: SessionUser
    remember: boolean
}

export const SESSION_STORAGE = "SESSION_STORAGE";
export const SESSION_CHANGE_EVENT = "valigo:session-changed";

function notifySessionChange(userId: string | number, mergeGuest: boolean) {
    if (typeof window !== "undefined") {
        window.dispatchEvent(
            new CustomEvent(SESSION_CHANGE_EVENT, {
                detail: { userId, mergeGuest },
            })
        );
    }
}

export function saveSession(user: SessionUser, remember = false): SessionAuth {
    const session: SessionAuth = {user, remember};
    try {
        sessionStorage.setItem(SESSION_STORAGE, JSON.stringify(session));
    } catch (e) {}

    notifySessionChange(user.id, true);
    return session;
}

export function getSession(): SessionAuth | null {
    try {
        const raw = sessionStorage.getItem(SESSION_STORAGE);
        if (!raw) return null;

        const parsed = JSON.parse(raw);
        if (!parsed.user?.id || !parsed.user?.role) return null;
        return parsed;
    } catch (e) {return null;}
}

export function clearSession() {
    try {sessionStorage.removeItem(SESSION_STORAGE);}
    catch (e) {}

    notifySessionChange("guest", false);
}