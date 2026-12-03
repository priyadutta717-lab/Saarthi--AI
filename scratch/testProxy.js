async function testProxy() {
  try {
    console.log("Testing Vite -> FastAPI proxy on http://localhost:5173/api/health/metrics");
    const res = await fetch("http://localhost:5173/api/health/metrics");
    console.log("Status:", res.status);
    const data = await res.json();
    console.log("Response:", JSON.stringify(data.steps));

    console.log("\nTesting Vite -> FastAPI proxy on http://localhost:5173/api/analytics/cbi");
    const res2 = await fetch("http://localhost:5173/api/analytics/cbi");
    console.log("Status:", res2.status);
    const data2 = await res2.json();
    console.log("CBI Score:", data2.score, data2.riskCategory);

    console.log("\nPROXY VERIFICATION SUCCESSFUL!");
  } catch (err) {
    console.error("Proxy error:", err);
  }
}

testProxy();
