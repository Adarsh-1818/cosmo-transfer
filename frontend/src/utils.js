// src/utils.js
export function isValidSolAddress(address) {
  return /^([1-9A-HJ-NP-Za-km-z]{32,44})$/.test(address);
}

export async function getSolPriceUSD() {
  try {
    const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd");
    const data = await res.json();
    return data.solana.usd;
  } catch (err) {
    console.error("Failed to fetch SOL price:", err);
    return null;
  }
}
