import React, { Component } from "react";

export default class Cosmo extends Component {
  state = {
    tokens: [],
  };

  componentDidMount() {
    this.ws = new WebSocket("ws://127.0.0.1:8080/connect");

    this.ws.onopen = () => {
      console.log("Connected to WebSocket ✅");
    };

    this.ws.onmessage = (message) => {
      const token = JSON.parse(message.data);
      this.setState((prev) => ({
        tokens: [token, ...prev.tokens],
      }));
    };

    this.ws.onclose = () => {
      console.log("WebSocket disconnected ❌");
    };
  }

  componentWillUnmount() {
    this.ws.close();
  }

  render() {
    const { tokens } = this.state;

    return (
      <div style={{ padding: "20px" }}>
        <h1>Cosmo — Live Feed</h1>
        <p>Streaming from ws://localhost:8080</p>
        {tokens.length === 0 && <p>No tokens yet — waiting for stream...</p>}
        <ul>
          {tokens.map((token, idx) => (
            <li key={idx} style={{ marginBottom: "15px" }}>
              <img src={token.logo} alt={token.name} width={40} style={{ verticalAlign: "middle" }} />{" "}
              <strong>{token.name}</strong> ({token.symbol})<br />
              Mint: {token.mint}<br />
              Created: {new Date(token.createdAt).toLocaleTimeString()}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

