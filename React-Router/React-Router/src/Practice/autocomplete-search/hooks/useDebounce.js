import { useEffect, useState } from "react";

export default function useDebounce(text, time) {
    const [search, setSearch] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearch(text);
        }, time)
        return () => { clearTimeout(timer) }
    }, [text]);

    return {
        search
    }
}