"use client";
import { useState } from "react";
import { getImageUrl } from "../services/api";

export default function ImageGallery({ images = [], title = "" }) {
  const [active, setActive] = useState(0);

  if (!images.length) {
    return (
      <div className="h-72 md:h-96 bg-gray-100 rounded-xl flex items-center justify-center text-6xl">
        🏠
      </div>
    );
  }

  return (
    <div>
      <div className="h-72 md:h-96 bg-gray-100 rounded-xl overflow-hidden mb-3">
        <img
          src={getImageUrl(images[active])}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <img
              key={i}
              src={getImageUrl(img)}
              alt=""
              onClick={() => setActive(i)}
              className={`h-20 w-28 object-cover rounded-lg flex-shrink-0 cursor-pointer transition ${i === active ? "ring-2 ring-offset-2" : "opacity-70 hover:opacity-100"}`}
              style={i === active ? { "--tw-ring-color": "#2962ff" } : {}}
            />
          ))}
        </div>
      )}
    </div>
  );
}
