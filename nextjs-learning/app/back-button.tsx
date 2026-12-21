"use client"
import { useRouter, usePathname } from "next/navigation"

export default function BackButton() {
    const router = useRouter(); // when you want to navigate between pages
    const pathname = usePathname(); // use for get to know the current url path

    return (
        <div className="flex justify-between gap-4">
            <span>you are on {pathname}</span>

            <button onClick={() => router.push("/")}>Go home</button>
            <button onClick={() => router.back()}>Back</button>
        </div>
    )
}