"use client"

import { Card } from "@/components/ui/card"
import { formatCUSD } from "@/lib/celo/contract-utils"
import { TrendingUp, Target, Flame } from "lucide-react"

interface DashboardStatsProps {
  totalSavings: bigint
  userStreak: bigint
  goalsCount: number
}

export function DashboardStats({ totalSavings, userStreak, goalsCount }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Savings</p>
            <p className="text-3xl font-bold text-foreground">{formatCUSD(totalSavings)} cUSD</p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center">
            <TrendingUp className="h-6 w-6 text-primary" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Active Goals</p>
            <p className="text-3xl font-bold text-foreground">{goalsCount}</p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-accent/20 flex items-center justify-center">
            <Target className="h-6 w-6 text-accent" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-chart-4/10 to-chart-4/5 border-chart-4/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Saving Streak</p>
            <p className="text-3xl font-bold text-foreground">{userStreak.toString()} days</p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-chart-4/20 flex items-center justify-center">
            <Flame className="h-6 w-6 text-chart-4" />
          </div>
        </div>
      </Card>
    </div>
  )
}
