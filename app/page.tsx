import { WalletConnectButton } from "@/components/wallet-connect-button"
import { Card } from "@/components/ui/card"
import { Leaf, Smartphone, TrendingUp, Users } from "lucide-react"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">CeloSave</h1>
            </div>
            <div className="text-xs text-muted-foreground">Alfajores Testnet</div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight">
            Save Smarter with AI on Celo
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Your mobile-first savings assistant powered by blockchain technology. Ultra-low fees, carbon-negative, and
            built for everyone.
          </p>

          <div className="max-w-md mx-auto pt-4">
            <WalletConnectButton />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <Card className="hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Smartphone className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-base">Mobile-First</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Optimized for MiniPay with 10M+ users. Save on the go.
            </p>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
              <TrendingUp className="h-6 w-6 text-accent" />
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-base">Ultra-Low Fees</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sub-penny transaction costs. Save more, spend less on fees.
            </p>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
              <Leaf className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-base">Carbon Negative</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Save money while saving the planet on Celo's green blockchain.
            </p>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <div className="h-12 w-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-chart-3" />
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-base">Cross-Border</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Share savings goals with family and friends worldwide.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-12 md:py-16 mb-12">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
          <div className="text-center space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">Ready to Start Saving?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Connect your wallet to access your personalized AI savings assistant, create goals, and start building
              your financial future on Celo.
            </p>
          </div>
        </Card>
      </section>
    </main>
  )
}
