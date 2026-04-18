"use client";

import { useState } from "react";
import { formatEther } from "viem";
import { ConnectWalletClient } from "./client";

export default function WalletComponent() {
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState("");

  async function handleClick() {
    try {
      await window.ethereum?.request({ method: "eth_requestAccounts" });

      const walletClient = ConnectWalletClient();
      const [walletAddress] = await walletClient.getAddresses();

      const rawBalance = await window.ethereum?.request({
        method: "eth_getBalance",
        params: [walletAddress, "latest"],
      });

      if (!rawBalance) {
        throw new Error("Не удалось получить баланс");
      }

      setAddress(walletAddress);
      setBalance(formatEther(BigInt(rawBalance as string)));
    } catch (error) {
      alert(`Connection failed: ${error}`);
    }
  }

  return (
    <div className="card">
      <h2>1. Подключение кошелька</h2>
      <Status address={address} balance={balance} />
      <button
        className="px-8 py-2 rounded-md flex flex-row items-center justify-center border border-[#1e2124] hover:border hover:border-indigo-600 shadow-md shadow-indigo-500/10"
        onClick={handleClick}
      >
        <h1 className="mx-auto">Connect Wallet</h1>
      </button>
    </div>
  );
}

function Status({
  address,
  balance,
}: {
  address: string | null;
  balance: string;
}) {
  if (!address) {
    return (
      <div style={{ display: "flex", alignItems: "center", marginBottom: 16 }}>
        <div
          style={{
            border: "1px solid #dc2626",
            background: "#dc2626",
            borderRadius: "9999px",
            width: 8,
            height: 8,
            marginRight: 8,
          }}
        />
        <div>Disconnected</div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "center", width: "100%", marginBottom: 16 }}>
      <div
        style={{
          border: "1px solid #22c55e",
          background: "#22c55e",
          borderRadius: "9999px",
          width: 8,
          height: 8,
          marginRight: 8,
        }}
      />
      <div>
        {address}
        <br />
        <b>Balance:</b> {balance} <b>ETH</b>
      </div>
    </div>
  );
}