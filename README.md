# Four-Operation Calculator (Full Stack)

React (Vite) + Express. No database needed.
Enter two numbers, press + − × ÷, and the server calculates the result.

## Run locally
Terminal 1 (backend):
    cd server
    npm install
    npm run dev          # http://localhost:5000

Terminal 2 (frontend):
    cd client
    npm install
    npm run dev          # http://localhost:5173

## API
POST /api/calculate
Body: { "a": 8, "b": 2, "op": "add" | "subtract" | "multiply" | "divide" }
Success: { "result": 10 }
Error (400): { "error": "Cannot divide by zero" }

Divide by zero and empty/invalid input are rejected with a clear message.
