import { LoadingSpinner } from "@/components/loading-spinner"

export function PageLoading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-4">
        <LoadingSpinner />
        <p className="text-muted-foreground">Chargement en cours...</p>
      </div>
    </div>
  )
}
