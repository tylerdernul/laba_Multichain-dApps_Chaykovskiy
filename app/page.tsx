import TokenComponent from "./tokenComponent";
import TransactionComponent from "./transactionComponent";
import WalletComponent from "./walletComponent";

export default function Home() {
  return (
    <main>
      <div className="page">
        <WalletComponent />
        <TransactionComponent />
        <TokenComponent />
        <div className="note">
          Для работы нужен установленный MetaMask, сеть Sepolia и немного тестовых ETH для отправки транзакции.
        </div>
      </div>
    </main>
  );
}
