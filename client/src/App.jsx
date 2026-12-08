import { useState } from "react";

const OPERATIONS = [
  { key: "add", symbol: "+", label: "Add" },
  { key: "subtract", symbol: "−", label: "Subtract" },
  { key: "multiply", symbol: "×", label: "Multiply" },
  { key: "divide", symbol: "÷", label: "Divide" },
];

export default function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState(null);
  const [expression, setExpression] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const calculate = async (op) => {
    setError("");
    setResult(null);
    setBusy(true);
    try {
      const res = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ a, b, op: op.key }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setResult(data.result);
      setExpression(`${a} ${op.symbol} ${b}`);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const clear = () => {
    setA(""); setB(""); setResult(null); setError(""); setExpression("");
  };

  return (
    <main className="app">
      <section className="card">
        <h1>Calculator</h1>

        <div className="inputs">
          <label>
            First number
            <input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} placeholder="e.g. 8" />
          </label>
          <label>
            Second number
            <input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} placeholder="e.g. 2" />
          </label>
        </div>

        <div className="ops">
          {OPERATIONS.map((op) => (
            <button key={op.key} disabled={busy} onClick={() => calculate(op)} aria-label={op.label} title={op.label}>
              {op.symbol}
            </button>
          ))}
        </div>

        <div className="output" aria-live="polite">
          {error && <p className="error">{error}</p>}
          {result !== null && (
            <>
              <p className="expr">{expression} =</p>
              <p className="result">{result}</p>
            </>
          )}
        </div>

        <button className="clear" onClick={clear}>Clear</button>
      </section>
    </main>
  );
}
