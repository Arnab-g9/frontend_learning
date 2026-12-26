"use client";

import { useState, useEffect } from "react";
export default function ThemeToggle() {
    const [theme, setTheme] = useState<"light" | "dark">("light");

    useEffect(() => {
        const saved = localStorage.getItem("theme");
        if (saved === "dark") {
            setTheme("dark");
        }
    }, []);

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme ?? "");
        localStorage.setItem("theme", theme ?? "");
    }, [theme])

    return <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Switch to theme {theme === "light" ? "dark" : "light"}
    </button>
}