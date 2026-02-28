import React, { useState } from "react";
import "./App.css";

function App() {
  const [cardNumber, setCardNumber] = useState("");
  const [pin, setPin] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [balance, setBalance] = useState("");
  const [transactions, setTransactions] = useState([]);

  const handleLogin = async () => {
    const res = await fetch(
      `http://localhost:8080/atm/login?cardNumber=${cardNumber}&pin=${pin}`
    );
    const data = await res.text();

    if (data === "Login Successful") {
      setLoggedIn(true);
      setMessage("");
    } else {
      setMessage(data);
    }
  };

  const checkBalance = async () => {
    const res = await fetch("http://localhost:8080/atm/balance");
    const data = await res.text();
    setBalance(data);
  };

  const deposit = async () => {
    const res = await fetch(
      `http://localhost:8080/atm/deposit?amount=${amount}`
    );
    const data = await res.text();
    setMessage(data);

    setTransactions([...transactions, `Deposited ₹${amount}`]);
    setAmount("");
  };

  const withdraw = async () => {
    const res = await fetch(
      `http://localhost:8080/atm/withdraw?amount=${amount}`
    );
    const data = await res.text();
    setMessage(data);

    if (!data.includes("Insufficient")) {
      setTransactions([...transactions, `Withdrawn ₹${amount}`]);
      setAmount("");
    }
  };

  return (
    <div className="container">
      {!loggedIn ? (
        <div className="card">
          <h1>Insert Card</h1>

          <input
            type="text"
            placeholder="Enter Card Number"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter PIN"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />

          <button onClick={handleLogin}>Insert Card</button>

          <p
            className="result"
            style={{
              color:
                message.includes("Invalid") ? "red" : "lightgreen",
            }}
          >
            {message}
          </p>
        </div>
      ) : (
        <div className="card">

          <div className="header">
            <h1>ATM Dashboard</h1>
            <button className="logout" onClick={() => setLoggedIn(false)}>
              Logout
            </button>
          </div>

          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <div className="buttons">
            <button onClick={deposit}>Deposit</button>
            <button onClick={withdraw}>Withdraw</button>
            <button onClick={checkBalance}>Check Balance</button>
          </div>

          <p
            className="result"
            style={{
              color:
                message.includes("Invalid") ||
                message.includes("Insufficient")
                  ? "red"
                  : "lightgreen",
            }}
          >
            {message}
          </p>

          <p className="result">{balance}</p>

          <h3>Transaction History</h3>
          <ul>
            {transactions.map((t, index) => (
              <li key={index}>{t}</li>
            ))}
          </ul>

        </div>
      )}
    </div>
  );
}

export default App;
