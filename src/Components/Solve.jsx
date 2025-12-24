export default function Solve() {
  const handleReset = () => {
    alert("Reset editor logic here");
  };

  return (
    <div
      style={{
        backgroundColor: "#f6f8fc",
        minHeight: "100vh",
        paddingBottom: "24px",
      }}
    >
      {/* ================= TOP: QUESTION (SCROLLABLE) ================= */}
      <div
        style={{
          height: "45vh",
          overflowY: "auto",
          padding: "24px",
        }}
      >
        <div className="bg-white p-4 rounded-4">

          <h5 className="fw-bold">
            1. First And Last Position Of An Element In Sorted Array
          </h5>

          <h6 className="fw-semibold mt-4">Problem Statement</h6>
          <p>
            You have been given a sorted array ARR consisting of N elements and
            an integer K. Your task is to find the first and last occurrence of K.
          </p>

          <strong>Note:</strong>
          <ol>
            <li>If K is not present, return -1 -1</li>
            <li>ARR may contain duplicate elements</li>
          </ol>

          <strong className="d-block mt-4">
            Detailed Explanation (Input / Output Format, Notes, Images)
          </strong>

          <h6 className="fw-semibold mt-3">Constraints</h6>
          <pre>
            <p>1 ≤ T ≤ 100</p>
            <p>1 ≤ N ≤ 5000</p>
            <p>0 ≤ K ≤ 10^5</p>
            <p>0 ≤ ARR[i] ≤ 10^5</p>
            <p>Time Limit: 1 Second</p>
          </pre>

          <h6 className="fw-semibold mt-3">Sample Input</h6>
          <pre>
            <p>2</p>
            <p>6 3 0</p>
            <p>5 5 6 </p>
            <p>6 6</p>
          </pre>

          <h6 className="fw-semibold mt-3">Sample Output</h6>
          <pre>
            <p>-1 -1</p>
            <p>4 7</p>
          </pre>

        </div>
      </div>

      {/* ================= BOTTOM: EDITOR + CONSOLE ================= */}
      <div className="container-fluid px-4 mt-3">

        {/* ===== PYTHON PILL (TOP OF BLACK BOX) ===== */}
        <div className="mb-3">
          <div
            className="d-flex align-items-center justify-content-between px-3 py-2"
            style={{
              width: "150px",
              backgroundColor: "#f1f4fa",
              borderRadius: "14px",
              fontWeight: "600",
            }}
          >
            <span>Python</span>
            <i
              className="bi bi-arrow-repeat"
              style={{
                cursor: "pointer",
                fontSize: "18px",
                color: "#2f3c8f",
              }}
              title="Reset Code"
              onClick={handleReset}
            />
          </div>
        </div>

        <div className="row g-4">

          {/* ================= CODE EDITOR ================= */}
          <div className="col-md-8">
            <div
              className="rounded-4"
              style={{
                backgroundColor: "#2b2b2b",
                height: "380px",
                padding: "20px",
                overflowY: "auto",
                color: "#e6e6e6",
                fontFamily: "monospace",
                fontSize: "15px",
              }}
            >
              <pre style={{ margin: 0 }}>
                {`1  #include <bits/stdc++.h>
2  Pair<int, int> FirstAndLastPosition(Vector<int>& Arr, Int N, Int K)
3  {
4      // Write Your Code Here
5  }`}
              </pre>
            </div>
          </div>

          {/* ================= CONSOLE ================= */}
          <div className="col-md-4">
            <div
              className="bg-white rounded-4"
              style={{
                height: "380px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Console Header */}
              <div className="d-flex justify-content-between align-items-center px-4 py-3 border-bottom">
                <h6 className="fw-bold mb-0">Console</h6>
                <div className="d-flex gap-3">
                  <i className="bi bi-gear" title="Settings" />
                  <i className="bi bi-fullscreen" title="Fullscreen" />
                </div>
              </div>

              {/* Tabs */}
              <div className="d-flex gap-4 px-4 py-2">
                <span className="fw-semibold">Sample</span>
                <span className="text-muted">Custom</span>
              </div>

              {/* Input Area */}
              <div className="px-4 pb-4 flex-grow-1">
                <textarea
                  className="form-control h-100"
                  placeholder="Write your input cases here
1234"
                  style={{ resize: "none" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ================= RUN / SUBMIT ================= */}
        <div className="d-flex justify-content-center gap-4 mt-4">
          <button className="btn btn-danger px-5 py-3 fw-semibold rounded-4">
            Run
          </button>
          <button
            className="btn px-5 py-3 fw-semibold text-white rounded-4"
            style={{ backgroundColor: "#2f3c8f" }}   // mcq-blue
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}