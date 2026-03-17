"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

const photos = [
  { id: 1, src: "/fotos/foto1.jpg", alt: "Araceli de pequeña 1" },
  { id: 2, src: "/fotos/foto2.jpg", alt: "Araceli de pequeña 2" },
  { id: 3, src: "/fotos/foto3.jpg", alt: "Araceli de pequeña 3" },
  { id: 4, src: "/fotos/foto4.jpg", alt: "Araceli de pequeña 4" },
]

interface SecretGalleryProps {
  isOpen: boolean
  onClose: () => void
}

export function SecretGallery({ isOpen, onClose }: SecretGalleryProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-card rounded-xl shadow-xl max-w-lg w-[90%] max-h-[80vh] overflow-hidden">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl text-foreground">Encontraste el lugar secreto!!</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Acá estan algunos momentos especiales de Ara</p>
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="grid grid-cols-2 gap-4">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="aspect-square bg-muted rounded-lg border border-pink-200 overflow-hidden"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-6">
            Son momentos que atesoraremos por siempre ♡
          </p>
        </div>
      </div>
    </div>
  )
}
