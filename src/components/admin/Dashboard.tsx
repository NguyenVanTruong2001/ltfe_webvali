import {useEffect, useState} from "react";
import {getSession} from "../account/session.ts";
import AdminPageHeader from "./AdminPage-Header.tsx";

export default function AdminDashboard() {
    const [session, setSession] = useState(() => getSession())
    useEffect(() => {
        setSession(getSession)
    }, []);

    return (
        <>
            {session ? (
                <>
                    {session.user.role === "Admin" ? (
                        <>
                            <AdminPageHeader />

                        </>
                    ) : (<></>)}
                </>
            ) : (<></>)}
        </>
    );
}