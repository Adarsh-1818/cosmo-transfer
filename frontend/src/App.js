import React, { Component } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Cosmo from "./components/Cosmo";
import Transfer from "./components/Transfer";

export default class App extends Component {
  render() {
    return (
      <Router>
        <div style={{ padding: "20px" }}>
          <Link to="/cosmo" style={{ marginRight: "20px" }}>Cosmo</Link>
          <Link to="/transfer">Transfer</Link>
        </div>
        <Routes>
          <Route path="/cosmo" element={<Cosmo />} />
          <Route path="/transfer" element={<Transfer />} />
          <Route path="*" element={<Cosmo />} />
        </Routes>
      </Router>
    );
  }
}



