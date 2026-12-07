"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFavorite((favorite) => !favorite)}
      className={`mt-4 block rounded-md border px-4 py-2 text-sm font-medium ${
        isFavorite
          ? "border-red-600 bg-red-600 text-white"
          : "border-gray-300 hover:bg-red-100"
      }`}
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}
