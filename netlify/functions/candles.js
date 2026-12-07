exports.handler = async function (event) {
  const symbol = (event.queryStringParameters && event.queryStringParameters.s) || "EURUSD";
  const now = Math.floor(Date.now() / 1000);
  const candles = Array.from({ length: 20 }, (_, i) => {
    const time = now - (20 - i) * 60;
    const base = 1.1 + (i % 5) * 0.002;
    return { time, open: base, high: base + 0.001, low: base - 0.001, close: base + 0.0005 };
  });
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ symbol, candles })
  };
};
