"use client";

import { useState } from "react";
import { Address, getContract } from "viem";
import { contractAbi } from "./abi";
import { ConnectWalletClient } from "./client";

export default function TokenComponent() {
  const [contractAddress, setContractAddress] = useState("0xae2a37b60b7af7fcca8167df617f82a34f22719c");
  const [tokenId, setTokenId] = useState("1");

  const setValue = (setter: (value: string) => void) => (evt: React.ChangeEvent<HTMLInputElement>) =>
    setter(evt.target.value);

  async function buttonClick() {
    try {
      const walletClient = ConnectWalletClient();
      await window.ethereum?.request({ method: "eth_requestAccounts" });
      const checkedAddress = contractAddress as Address;

      const contract = getContract({
        address: checkedAddress,
        abi: contractAbi,
        client: walletClient,
      });

      const symbol = await contract.read.symbol();
      const name = await contract.read.name();
      const token_id = BigInt(tokenId);
      const owner = await contract.read.ownerOf([token_id]);

      alert(`Symbol: ${symbol}\nName: ${name}\nOwner of token_id = ${token_id} is ${owner}`);
    } catch (error) {
      alert(`Error: ${error}`);
    }
  }

  return (
    <div className="card">
      <h2>3. Чтение данных смарт-контракта</h2>
      <label>
        Address:
        <input placeholder="Smart Contract Instance" value={contractAddress} onChange={setValue(setContractAddress)} />
      </label>
      <br />
      <label>
        Token Id:
        <input placeholder="1" value={tokenId} onChange={setValue(setTokenId)} />
      </label>
      <button
        className="px-8 py-2 rounded-md flex flex-row items-center justify-center border border-[#1e2124] hover:border hover:border-indigo-600 shadow-md shadow-indigo-500/10"
        onClick={buttonClick}
      >
        <h1 className="text-center">Token Info</h1>
      </button>
    </div>
  );
}
