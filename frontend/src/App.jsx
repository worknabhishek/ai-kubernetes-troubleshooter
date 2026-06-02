import { useState } from "react";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzePod = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/analyze/nginx-crash"
      );

      const data = await response.json();

      setResult(data);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a, #1e293b, #111827)",
        fontFamily: "Inter, sans-serif",
        padding: "40px",
        color: "white",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            backdropFilter: "blur(20px)",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "24px",
            padding: "40px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          }}
        >
          <h1
            style={{
              fontSize: "3.5rem",
              textAlign: "center",
              marginBottom: "10px",
            }}
          >
            🤖 AI Kubernetes Troubleshooter
          </h1>

          <p
            style={{
              textAlign: "center",
              color: "#cbd5e1",
              marginBottom: "30px",
              fontSize: "1.1rem",
            }}
          >
            Analyze Kubernetes failures using AI-powered root cause analysis
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <button
              onClick={analyzePod}
              style={{
                background: "#3b82f6",
                border: "none",
                padding: "16px 28px",
                borderRadius: "12px",
                color: "white",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              {loading ? "Analyzing..." : "Analyze nginx-crash"}
            </button>
          </div>
        </div>

        {result && (
          <div
            style={{
              marginTop: "30px",
              display: "grid",
              gap: "20px",
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(20px)",
                borderRadius: "20px",
                padding: "24px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <h2>🚨 Kubernetes Event</h2>

              <p>
                <strong>Pod:</strong> {result.pod}
              </p>

              <p>
                <strong>Status:</strong> {result.reason}
              </p>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(20px)",
                borderRadius: "20px",
                padding: "24px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <h2>🔍 Root Cause</h2>
              <p>{result.analysis?.root_cause}</p>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(20px)",
                borderRadius: "20px",
                padding: "24px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <h2>📖 Why It Happened</h2>
              <p>{result.analysis?.why_it_happened}</p>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(20px)",
                borderRadius: "20px",
                padding: "24px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <h2>🛠 Suggested Fix</h2>
              <p
                style={{
                  whiteSpace: "pre-wrap",
                }}
              >
                {result.analysis?.suggested_fix}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;