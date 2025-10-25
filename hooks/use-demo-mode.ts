"use client"

import { useState, useEffect } from "react"
import type { SavingsGoal, CreateGoalParams, SaveToGoalParams, WithdrawParams } from "@/lib/celo/types"
import { useToast } from "@/hooks/use-toast"

const DEMO_STORAGE_KEY = "celosave-demo-data"

interface DemoData {
  goals: SavingsGoal[]
  totalSavings: bigint
  userStreak: bigint
}

export function useDemoMode(address: string | undefined) {
  const { toast } = useToast()
  const [demoData, setDemoData] = useState<DemoData>({
    goals: [],
    totalSavings: 0n,
    userStreak: 0n,
  })
  const [isLoading, setIsLoading] = useState(true)

  // Load demo data from localStorage on mount
  useEffect(() => {
    if (!address) {
      setIsLoading(false)
      return
    }

    try {
      const stored = localStorage.getItem(`${DEMO_STORAGE_KEY}-${address}`)
      if (stored) {
        const parsed = JSON.parse(stored)
        // Convert string representations back to bigint
        setDemoData({
          goals: parsed.goals.map((g: any) => ({
            ...g,
            id: BigInt(g.id),
            targetAmount: BigInt(g.targetAmount),
            currentAmount: BigInt(g.currentAmount),
            deadline: BigInt(g.deadline),
            createdAt: BigInt(g.createdAt),
          })),
          totalSavings: BigInt(parsed.totalSavings),
          userStreak: BigInt(parsed.userStreak),
        })
      }
    } catch (error) {
      console.error("Error loading demo data:", error)
    }
    setIsLoading(false)
  }, [address])

  const saveDemoData = (data: DemoData) => {
    if (!address) return

    try {
      // Convert bigints to strings for JSON serialization
      const serializable = {
        goals: data.goals.map((g) => ({
          id: g.id.toString(),
          owner: g.owner,
          name: g.name,
          targetAmount: g.targetAmount.toString(),
          currentAmount: g.currentAmount.toString(),
          deadline: g.deadline.toString(),
          isActive: g.isActive,
          createdAt: g.createdAt.toString(),
        })),
        totalSavings: data.totalSavings.toString(),
        userStreak: data.userStreak.toString(),
      }
      localStorage.setItem(`${DEMO_STORAGE_KEY}-${address}`, JSON.stringify(serializable))
      setDemoData(data)
    } catch (error) {
      console.error("Error saving demo data:", error)
      toast({
        title: "Error saving data",
        description: "Failed to save demo data to local storage",
        variant: "destructive",
      })
    }
  }

  const createGoal = async (params: CreateGoalParams) => {
    if (!address) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to create a goal",
        variant: "destructive",
      })
      return
    }

    // Simulate transaction delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newGoal: SavingsGoal = {
      id: BigInt(Date.now()),
      owner: address as `0x${string}`,
      name: params.name,
      targetAmount: params.targetAmount,
      currentAmount: 0n,
      deadline: params.deadline,
      isActive: true,
      createdAt: BigInt(Math.floor(Date.now() / 1000)),
    }

    const updatedData = {
      ...demoData,
      goals: [...demoData.goals, newGoal],
    }

    saveDemoData(updatedData)

    toast({
      title: "Goal created! (Demo Mode)",
      description: `Your "${params.name}" goal has been created successfully`,
    })

    return "0xdemo" + Date.now()
  }

  const saveToGoal = async (params: SaveToGoalParams) => {
    if (!address) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to save",
        variant: "destructive",
      })
      return
    }

    // Simulate transaction delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const updatedGoals = demoData.goals.map((goal) => {
      if (goal.id === params.goalId) {
        return {
          ...goal,
          currentAmount: goal.currentAmount + params.amount,
        }
      }
      return goal
    })

    const updatedData = {
      goals: updatedGoals,
      totalSavings: demoData.totalSavings + params.amount,
      userStreak: demoData.userStreak + 1n,
    }

    saveDemoData(updatedData)

    toast({
      title: "Saved successfully! (Demo Mode)",
      description: "Your savings have been added to your goal",
    })

    return "0xdemo" + Date.now()
  }

  const withdraw = async (params: WithdrawParams) => {
    if (!address) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to withdraw",
        variant: "destructive",
      })
      return
    }

    // Simulate transaction delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const updatedGoals = demoData.goals.map((goal) => {
      if (goal.id === params.goalId) {
        return {
          ...goal,
          currentAmount: goal.currentAmount - params.amount,
        }
      }
      return goal
    })

    const updatedData = {
      goals: updatedGoals,
      totalSavings: demoData.totalSavings - params.amount,
      userStreak: demoData.userStreak,
    }

    saveDemoData(updatedData)

    toast({
      title: "Withdrawal successful! (Demo Mode)",
      description: "Funds have been transferred to your wallet",
    })

    return "0xdemo" + Date.now()
  }

  const deleteGoal = async (goalId: bigint) => {
    if (!address) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to delete a goal",
        variant: "destructive",
      })
      return
    }

    // Simulate transaction delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const goalToDelete = demoData.goals.find((g) => g.id === goalId)
    const updatedGoals = demoData.goals.filter((goal) => goal.id !== goalId)

    const updatedData = {
      goals: updatedGoals,
      totalSavings: goalToDelete ? demoData.totalSavings - goalToDelete.currentAmount : demoData.totalSavings,
      userStreak: demoData.userStreak,
    }

    saveDemoData(updatedData)

    toast({
      title: "Goal deleted (Demo Mode)",
      description: "Your goal has been removed",
    })

    return "0xdemo" + Date.now()
  }

  const refetch = () => {
    // In demo mode, data is already in state
    return Promise.resolve()
  }

  return {
    userGoals: demoData.goals,
    totalSavings: demoData.totalSavings,
    userStreak: demoData.userStreak,
    isLoadingGoals: isLoading,
    createGoal,
    saveToGoal,
    withdraw,
    deleteGoal,
    refetchGoals: refetch,
    refetchTotalSavings: refetch,
    refetchStreak: refetch,
    isDemoMode: true,
  }
}
