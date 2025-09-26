"use client"

import { useState } from "react"
import Link from "next/link"

const images = [
  { id: "1", url: "https://picsum.photos/id/1015/800/600" },
  { id: "2", url: "https://picsum.photos/id/1025/800/600" },
  { id: "3", url: "https://picsum.photos/id/1035/800/600" },
  { id: "4", url: "https://picsum.photos/id/1045/800/600" },
  { id: "5", url: "https://picsum.photos/id/1055/800/600" },
]

export default function FeedPage() {
  const [caption, setCaption] = useState("")

  return (
    <div className="space-y-8">
      {/* Form nhập caption */}
      <section className="p-4 border rounded ">
        <h2 className="font-bold mb-2 text-lg">Create Post</h2>
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Enter caption..."
          className="border p-2 w-full rounded"
        />
      </section>

      <section>
        <h2 className="font-semibold mb-4">Your Feed</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img) => (
            <Link
              key={img.id}
              href={`/feed-with-modal/photo/${img.id}`}
              scroll={false} 
            >
              <img
                src={img.url}
                alt={`photo-${img.id}`}
                className="w-full h-auto rounded cursor-pointer hover:opacity-80 transition"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
