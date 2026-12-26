'use client';

import { useState } from "react";

interface ModalProps {
    children: React.ReactNode;
}

export default function Modal({ children }: ModalProps) {
    const [open, setOpen] = useState<boolean>(false);
    return <>
        <button onClick={() => setOpen(true)}>
            View Details
        </button>
        {
            open && <div className="modal">{children}</div>
        }
        {/* <h1>Current time: {new Date().toLocaleTimeString()}</h1> */} {/* Hydartion miss-match example */}
    </>
}