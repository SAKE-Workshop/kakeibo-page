import { Header } from "../components/Header";
import {
  Button,
  Center,
  Container,
  Field,
  HStack,
  Input,
  RadioGroup,
  Text,
  VStack,
} from "@chakra-ui/react";
import React from "react";
import { useNavigate } from "react-router";
import { useAddTransactions } from "../hooks/useAddTransactions";

type TransactionType = "income" | "expense";

function InputPage() {
  const { addTransaction, createTransactionData, error, isLoading } =
    useAddTransactions();
  const [transactionType, setTransactionType] =
    React.useState<TransactionType>("expense");
  const [item, setItem] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [date, setDate] = React.useState("");

  const navigate = useNavigate();

  const onCancel = () => {
    navigate("/");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let adjustedAmount = Number(amount);
    if (transactionType === "expense" && adjustedAmount > 0) {
      adjustedAmount = -adjustedAmount;
    }

    const transactionData = createTransactionData(
      transactionType,
      item,
      adjustedAmount,
      date,
    );

    try {
      await addTransaction(transactionData);
      navigate("/");
    } catch {
      // The hook exposes the request error below.
    }
  };

  return (
    <>
      <Header />
      <Container maxW="md" py={6}>
        <Center>
          <VStack
            maxW="xl"
            width="full"
            gap={4}
            as="form"
            onSubmit={handleSubmit}
          >
            <RadioGroup.Root
              defaultValue="expense"
              onValueChange={(e) =>
                setTransactionType(e.value as TransactionType)
              }
            >
              <HStack gap={4}>
                <RadioGroup.Item value="expense">
                  <RadioGroup.ItemHiddenInput />
                  <RadioGroup.ItemIndicator />
                  <RadioGroup.ItemText>支出</RadioGroup.ItemText>
                </RadioGroup.Item>
                <RadioGroup.Item value="income">
                  <RadioGroup.ItemHiddenInput />
                  <RadioGroup.ItemIndicator />
                  <RadioGroup.ItemText>収入</RadioGroup.ItemText>
                </RadioGroup.Item>
              </HStack>
            </RadioGroup.Root>

            <Field.Root required>
              <Field.Label>項目</Field.Label>
              <Input
                placeholder="項目を入力してください"
                value={item}
                required
                maxLength={20}
                onChange={(e) => setItem(e.target.value)}
              />
            </Field.Root>
            <Field.Root required>
              <Field.Label>金額</Field.Label>
              <Input
                type="number"
                placeholder="金額を入力してください"
                value={amount}
                required
                onChange={(e) => setAmount(e.target.value)}
                min={1}
              />
            </Field.Root>
            <Field.Root required>
              <Field.Label>日付</Field.Label>
              <Input
                type="date"
                value={date}
                required
                onChange={(e) => setDate(e.target.value)}
              />
            </Field.Root>
            {error && (
              <Text role="alert" color="red.600">
                {error.message}
              </Text>
            )}
            <HStack width="sm" mt={4} gap={3}>
              <Button
                type="button"
                color="gray.500"
                variant="outline"
                flex={1}
                onClick={onCancel}
                fontWeight="bold"
              >
                キャンセル
              </Button>
              <Button
                type="submit"
                colorPalette="teal"
                flex={1}
                fontWeight="bold"
                loading={isLoading}
                disabled={isLoading}
              >
                登録
              </Button>
            </HStack>
          </VStack>
        </Center>
      </Container>
    </>
  );
}

export default InputPage;
