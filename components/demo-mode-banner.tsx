import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function DemoModeBanner() {
  return (
    <Alert className="border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20">
      <AlertCircle className="h-4 w-4 text-yellow-600" />
      <AlertTitle className="text-yellow-900 dark:text-yellow-100">Demo Mode Active</AlertTitle>
      <AlertDescription className="text-yellow-800 dark:text-yellow-200">
        The CeloSave smart contract is not deployed yet. You're using demo mode with simulated transactions stored
        locally. All data is saved in your browser and will persist across sessions.
      </AlertDescription>
    </Alert>
  )
}
