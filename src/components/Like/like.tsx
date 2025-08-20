"use client";

import { useState } from "react";

export default function Like({ onToggle }: { onToggle: () => void }) {
  const [like, setLike] = useState(0);

  function countLike() {
    setLike(like + 1);
    onToggle(); // Notify parent to toggle background
  }

  return (
    <div className="flex items-center">
      <button
        className="my-4 text-2xl cursor-pointer"
        onClick={countLike}
      >
        ❤️
      </button>
      <span className="text-2xl ml-2">{like}</span>
    </div>
  );
}
