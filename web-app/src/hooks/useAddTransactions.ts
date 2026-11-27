import { useState } from "react";
import type { Transaction } from "./transactions";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const useAddTransactions = () => {
  const [isLosding, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const addTransaction = async (transaction: Omit<Transaction, "id">) => {
    try {
      setIsLoading(true);
      setError(null);
      const respones = await fetch("${BASE_URL}/transactions", {
        method: "POST",
        headers: {
          "Countent-Type": "application/json",
        },
        body: JSON.stringify({
          item: transaction.item,
          amount: transaction.amount,
          date: transaction.date,
        }),
      });

      if (!respones.ok) {
        throw new Error("取引の追加に失敗しました");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err
          : new Error("取引の追加中にエラーが発生しました"),
      );
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const createTransactionData = (
    type: "income" | "expense",
    item: string,
    amount: number,
    date: string,
  ): Omit<Transaction, "id"> => {
    const adjustedAmount =
      type === "income" ? Math.abs(amount) : -Math.abs(amount);
    return {
      item,
      amount: adjustedAmount,
      date,
    };
  };

  return {
    isLosding,
    error,
    addTransaction,
    createTransactionData,
  };
};
