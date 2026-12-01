import { useState } from "react";
import type { Transaction } from "./transactions";
import { API_BASE_URL } from "./api";

export const useAddTransactions = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const addTransaction = async (transaction: Omit<Transaction, "id">) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/transactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          item: transaction.item,
          amount: transaction.amount,
          date: transaction.date,
        }),
      });

      if (!response.ok) {
        const responseBody: unknown = await response.json().catch(() => null);
        const message =
          typeof responseBody === "object" &&
          responseBody !== null &&
          "message" in responseBody &&
          typeof responseBody.message === "string"
            ? responseBody.message
            : `HTTP ${response.status}`;
        throw new Error(`取引の追加に失敗しました: ${message}`);
      }
    } catch (err) {
      const requestError =
        err instanceof TypeError
          ? new Error(
              "バックエンドに接続できません。backend を起動し、localhost:3000 で待ち受けているか確認してください。",
              { cause: err },
            )
          : err instanceof Error
            ? err
            : new Error("取引の追加中にエラーが発生しました");
      setError(requestError);
      throw requestError;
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
    isLoading,
    error,
    addTransaction,
    createTransactionData,
  };
};
