import { Outlet } from "react-router";
import CompareBar from "../components/compare/CompareBar.tsx";

export default function Layout() {
    return (
        <>
            <Outlet />
            <CompareBar />
        </>
    );
}