"use client"

import Image from "next/image"
import { useState } from "react"

type Props = { params: { id: string } }

export default function PhotoModal({ params }: Props) {
      const [caption, setCaption] = useState("")
    

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-lg overflow-hidden shadow-xl max-w-4xl w-full relative">

        <Image
          src={`https://picsum.photos/id/10${params.id}5/800/600`}
          alt={`photo-${params.id}`}
          className="w-full rounded"
          width={1440}
          height={1280}
        />
        <p className="p-4 text-center text-sm text-gray-600">
          Photo ID: {params.id}
        </p>
         <section className="p-4 border rounded border-gray-800 text-black">
        <h2 className="font-bold mb-2 text-lg">Create Post</h2>
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Enter caption..."
          className="border p-2 w-full rounded"
        />
      </section>
      </div>
    </div>
  )
}
