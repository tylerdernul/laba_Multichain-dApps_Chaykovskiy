"use client";

import { useState } from "react";
import { parseGwei } from "viem";
import { ConnectWalletClient } from "./client";

export default function TransactionComponent() {
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");

  const setValue = (setter: (value: string) => void) => (evt: React.ChangeEvent<HTMLInputElement>) =>
    setter(evt.target.value);

  async function handleClick() {
    try {
      const walletClient = ConnectWalletClient();
      await window.ethereum?.request({ method: "eth_requestAccounts" });
      const [address] = await walletClient.getAddresses();

      const hash = await walletClient.sendTransaction({
        account: address,
        to: recipient as `0x${string}`,
        value: parseGwei(amount),
      });

      alert(`Transaction successful. Transaction Hash: ${hash}`);
    } catch (error) {
      alert(`Transaction failed: ${error}`);
    }
  }

  return (
    <div className="card">
      <h2>2. Отправка транзакции</h2>
      <label>
        Amount:
        <input placeholder="GWei" value={amount} onChange={setValue(setAmount)} />
      </label>
      <br />
      <label>
        Recipient:
        <input placeholder="0x..." value={recipient} onChange={setValue(setRecipient)} />
      </label>
      <button
        className="px-8 py-2 rounded-md flex flex-row items-center justify-center border border-[#1e2124] hover:border hover:border-indigo-600 shadow-md shadow-indigo-500/10"
        onClick={handleClick}
      >
        Send Transaction
      </button>
    </div>
  );
}
