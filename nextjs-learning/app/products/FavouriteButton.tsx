"use client";
import { useState } from "react";

export default function FavouriteButton() {
    const [favourited, setFavourited] = useState(false);
    return (
        <button onClick={() => setFavourited(!favourited)}>{favourited ? "Favourite" : "Not - Favourite"}</button>
    )
}