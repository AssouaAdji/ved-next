"use client"

import { useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"

interface LoadingImageProps {
  src: string
  alt: string
  className?: string
  skeletonClassName?: string
}

export function LoadingImage({ src, alt, className, skeletonClassName }: LoadingImageProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  return (
    <div className="relative">
      {isLoading && <Skeleton className={`absolute inset-0 ${skeletonClassName || "w-full h-48"}`} />}
      <img
        src={src || "/placeholder.svg"}
        alt={alt}
        className={`${className} ${isLoading ? "opacity-0" : "opacity-100"} transition-opacity duration-300`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false)
          setHasError(true)
        }}
      />
      {hasError && (
        <div
          className={`${skeletonClassName || "w-full h-48"} bg-muted flex items-center justify-center text-muted-foreground`}
        >
          <span className="text-sm">Image non disponible</span>
        </div>
      )}
    </div>
  )
}
