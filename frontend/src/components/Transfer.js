import React, { Component } from "react";
import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from "@solana/web3.js";
import toast, { Toaster } from "react-hot-toast";
import { isValidSolAddress, getSolPriceUSD } from "../utils";


export default class Transfer extends Component {
  state = {
    amount: "",
    to: "",
    solPrice: null,
    showUSD: false,
  };

  componentDidMount() {
    getSolPriceUSD().then((price) => this.setState({ solPrice: price }));
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  toggleUSD = () => {
    this.setState((prev) => ({ showUSD: !prev.showUSD }));
  };

sendSol = async () => {
  const { amount, to } = this.state;

  if (!window.solana || !window.solana.isPhantom) {
    return toast.error("Phantom wallet not found!");
  }

  if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
    return toast.error("Enter a valid amount");
  }

  if (!isValidSolAddress(to)) {
    return toast.error("Invalid SOL address");
  }

  try {
    const provider = window.solana;
    await provider.connect();

    const connection = new Connection("https://devnet.helius-rpc.com/?api-key=0f803376-0189-4d72-95f6-a5f41cef157d");
    const fromPubkey = provider.publicKey;
    const toPubkey = new PublicKey(to);

    // Create transaction
    const tx = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey,
        toPubkey,
        lamports: parseFloat(amount) * LAMPORTS_PER_SOL,
      })
    );

    // Set required transaction fields
    tx.feePayer = fromPubkey;
    tx.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;

    // Sign & send
    const { signature } = await provider.signAndSendTransaction(tx);
 toast.success(
      <div>
        Transaction sent! <br />
        <a
          href={`https://explorer.solana.com/tx/${signature}?cluster=devnet`}
          target="_blank"
          rel="noreferrer"
          style={{ textDecoration: "underline", color: "white" }}
        >
          View on Solana Explorer
        </a>
      </div>
    );

    // Wait for confirmation
    await connection.confirmTransaction(signature, { commitment: "processed" });
console.log("Transaction confirmed");
    toast.success(`Transaction confirmed! Signature: ${signature}`);
  } catch (err) {
    console.error(err);
    toast.error("Transaction failed: " + (err?.message || err));
  }
};


  render() {
    const { amount, to, solPrice, showUSD } = this.state;

    return (
      <div style={{ padding: "20px" }}>
        <h1>Transfer SOL</h1>
        <Toaster position="top-right" />
        <div style={{ marginBottom: "10px" }}>
          <label>Amount (in SOL): </label>
          <input type="text" name="amount" value={amount} onChange={this.handleChange} />
          {showUSD && solPrice && <span> (~${(parseFloat(amount) * solPrice).toFixed(2)})</span>}
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>To Wallet Address: </label>
          <input type="text" name="to" value={to} onChange={this.handleChange} style={{ width: "400px" }} />
        </div>
        <button onClick={this.toggleUSD}>
          {showUSD ? "Hide USD" : "Show USD"}
        </button>{" "}
        <button onClick={this.sendSol}>Send SOL</button>
      </div>
    );
  }
}


