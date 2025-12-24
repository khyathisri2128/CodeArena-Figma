import { Link } from "react-router-dom";

export default function Coding() {
    return (
        <div className="container mt-4 pb-5">

            {/* PAGE TITLE – ONLY MCQ BLUE USED */}
            <h1 className="text-center fw-bold mb-4">
                <span className="text-danger">Coding</span>{" "}
                <span style={{ color: "#2f3c8f", fontWeight: 700 }}>
                    Questions
                </span>
            </h1>

            {/* CENTERED CONTENT */}
            <div className="row justify-content-center">
                <div className="col-12 col-xl-11">

                    {/* SEARCH + LANGUAGE SECTION */}
                    <div className="row g-3 mb-4">

                        {/* SEARCH BAR */}
                        <div className="col-12 col-md-8">
                            <div className="input-group">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search ..."
                                    style={{
                                        height: "54px",
                                        fontSize: "16px",
                                        borderRadius: "16px 0 0 16px",
                                        border: "1.5px solid #6c757d",
                                    }}
                                />

                                <span
                                    className="input-group-text bg-white"
                                    style={{
                                        borderRadius: "0 16px 16px 0",
                                        border: "1.5px solid #6c757d",
                                        borderLeft: "0",
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18"
                                        height="18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle cx="11" cy="11" r="8" />
                                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                    </svg>
                                </span>
                            </div>
                        </div>

                        {/* LANGUAGE DROPDOWN */}
                        <div className="col-12 col-md-4">
                            <select
                                className="form-select"
                                style={{
                                    height: "54px",
                                    fontSize: "16px",
                                    borderRadius: "16px",
                                    border: "1.5px solid #6c757d",
                                }}
                            >
                                <option>Language ...</option>
                                <option>Python</option>
                                <option>JavaScript</option>
                                <option>Java</option>
                            </select>
                        </div>
                    </div>

                    {/* TABLE */}
                    <div
                        className="table-responsive"
                        style={{
                            maxHeight: "420px",
                            overflowY: "auto",
                            paddingBottom: "48px",
                        }}
                    >
                        <table className="table table-bordered mb-0 align-middle">

                            <thead className="table-dark sticky-top">
                                <tr>
                                    <th
                                        style={{
                                            fontSize: "22px",
                                            fontWeight: 600,
                                            padding: "36px 32px",
                                            textAlign: "center",
                                            verticalAlign: "middle",
                                        }}
                                    >
                                        Question Summary
                                    </th>
                                    <th
                                        style={{
                                            width: "180px",
                                            fontSize: "18px",
                                            fontWeight: 600,
                                            padding: "36px 16px",
                                            textAlign: "center",
                                            verticalAlign: "middle",
                                        }}
                                    >
                                        Test Case Count
                                    </th>
                                    <th
                                        style={{
                                            width: "160px",
                                            fontSize: "18px",
                                            fontWeight: 600,
                                            padding: "36px 16px",
                                            textAlign: "center",
                                            verticalAlign: "middle",
                                        }}
                                    >
                                        Language
                                    </th>
                                    <th
                                        style={{
                                            width: "160px",
                                            fontSize: "18px",
                                            fontWeight: 600,
                                            padding: "36px 16px",
                                            textAlign: "center",
                                            verticalAlign: "middle",
                                        }}
                                    >
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {Array.from({ length: 10 }).map((_, index) => (
                                    <tr key={index}>
                                        <td
                                            style={{
                                                padding: "24px 32px",
                                                fontSize: "16px",
                                                lineHeight: "1.7",
                                            }}
                                        >
                                            Library Fine Calculator: Design a program to compute overdue
                                            fines based on the number of late days and fine rules.
                                        </td>

                                        <td className="text-center">3</td>

                                        <td className="text-center">
                                            {index % 2 === 0 ? "Python" : "JavaScript"}
                                        </td>

                                        <td className="text-center">
                                            <Link
                                                to="/solve"
                                                className="btn btn-danger px-4 py-3 rounded-3"
                                                style={{
                                                    fontSize: "15px",
                                                    fontWeight: 500,
                                                    display: "inline-flex",
                                                    flexDirection: "column",
                                                    alignItems: "center",
                                                    gap: "4px",
                                                }}
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="18"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path d="M9 18h6" />
                                                    <path d="M10 22h4" />
                                                    <path d="M12 2a7 7 0 0 0-4 12c.6.5 1 1.5 1 2h6c0-.5.4-1.5 1-2a7 7 0 0 0-4-12z" />
                                                </svg>
                                                Solve
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>

                </div>
            </div>
        </div>
    );
}