"use client";

export default function Error({ reset }: { reset: () => void }) {
    return (
        <div>
            <p>something went wrong</p>
            <button onClick={() => reset()}> Try again</button >
        </div >
    )
}