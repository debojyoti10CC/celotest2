"use client"

import { useAccount } from "wagmi"
import { CELOSAVE_CONTRACT_ADDRESS } from "@/lib/celo/config"
import { useSupabaseGoals } from "./use-supabase-goals"
import { useBlockchainContract } from "./use-blockchain-contract"

export function useCeloSaveContract() {
  const { address, chain } = useAccount()

  const contractAddress = chain?.id === 44787 ? CELOSAVE_CONTRACT_ADDRESS.alfajores : CELOSAVE_CONTRACT_ADDRESS.mainnet
  const isContractDeployed = contractAddress !== "0x0000000000000000000000000000000000000000"

  const blockchainContract = useBlockchainContract()
  const supabaseGoals = useSupabaseGoals(address)

  // Use blockchain if contract is deployed, otherwise fallback to Supabase
  if (isContractDeployed) {
    return {
      ...blockchainContract,
      isDemoMode: false,
      isSupabaseMode: false,
      isBlockchainMode: true,
    }
  }

  // Fallback to Supabase
  return {
    userGoals: supabaseGoals.goals,
    totalSavings: supabaseGoals.goals.reduce((sum, goal) => sum + goal.currentAmount, 0n),
    userStreak: 0n,
    isLoadingGoals: supabaseGoals.isLoading,
    contractAddress,
    isContractDeployed: false,

    createGoal: supabaseGoals.createGoal,
    saveToGoal: supabaseGoals.saveToGoal,
    withdraw: supabaseGoals.withdrawFromGoal,
    deleteGoal: supabaseGoals.deleteGoal,

    refetchGoals: supabaseGoals.refetch,
    refetchTotalSavings: supabaseGoals.refetch,
    refetchStreak: supabaseGoals.refetch,

    isDemoMode: false,
    isSupabaseMode: true,
    isBlockchainMode: false,
  }
}
