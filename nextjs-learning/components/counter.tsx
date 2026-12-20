"use client";
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);
    return (
        <div>
            <button onClick={() => setCount(count => count + 1)}>
                Click me
            </button>
            <h3 className="text-2xl font-bold">{count}</h3>
        </div>
    )
}

export default Counter;