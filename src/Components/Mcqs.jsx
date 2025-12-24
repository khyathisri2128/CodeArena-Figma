import React, { useState } from "react";
import "./Mcqs.css";

const questions = [
    {
        id: 1,
        text:
            "Eesha Works For ISRO Where She Is Involved In A Mission To Intercept A Comet That Is Likely To Collide With In 1 Month. She Is Developing A C Program To Calculate The Trajectory Of The Missile To Be Launched To Intercept And Destroying The Approaching Comet. In Order To Achieve Highest Accuracy Of The Missile Trajectory What Data Type Should She Use For The Variables In Her Equation?",
        options: ["float", "double", "int", "long"],
    },
    {
        id: 2,
        text:
            "Eesha Works For ISRO Where She Is Involved In A Mission To Intercept A Comet That Is Likely To Collide With In 1 Month. She Is Developing A C Program To Calculate The Trajectory Of The Missile To Be Launched To Intercept And Destroying The Approaching Comet. In Order To Achieve Highest Accuracy Of The Missile Trajectory What Data Type Should She Use For The Variables In Her Equation?",
        options: ["float", "double", "char", "int"],
    },
    {
        id: 3,
        text:
            "Eesha Works For ISRO Where She Is Involved In A Mission To Intercept A Comet That Is Likely To Collide With In 1 Month. She Is Developing A C Program To Calculate The Trajectory Of The Missile To Be Launched To Intercept And Destroying The Approaching Comet. In Order To Achieve Highest Accuracy Of The Missile Trajectory What Data Type Should She Use For The Variables In Her Equation?",
        options: ["const", "static", "define", "final"],
    },
    {
        id: 4,
        text:
            "Eesha Works For ISRO Where She Is Involved In A Mission To Intercept A Comet That Is Likely To Collide With In 1 Month. She Is Developing A C Program To Calculate The Trajectory Of The Missile To Be Launched To Intercept And Destroying The Approaching Comet. In Order To Achieve Highest Accuracy Of The Missile Trajectory What Data Type Should She Use For The Variables In Her Equation?",
        options: ["&", "*", "#", "%"],
    },
    {
        id: 5,
        text:
            "Eesha Works For ISRO Where She Is Involved In A Mission To Intercept A Comet That Is Likely To Collide With In 1 Month. She Is Developing A C Program To Calculate The Trajectory Of The Missile To Be Launched To Intercept And Destroying The Approaching Comet. In Order To Achieve Highest Accuracy Of The Missile Trajectory What Data Type Should She Use For The Variables In Her Equation?",
        options: ["for", "while", "do-while", "foreach"],
    },
];

export default function Mcqs() {
    const [answers, setAnswers] = useState({});

    const handleChange = (qid, option) => {
        setAnswers((prev) => ({
            ...prev,
            [qid]: option,
        }));
    };

    const handleSubmit = () => {
        alert("Submitted successfully");
    };

    return (
        <div className="mcq-page container py-5">
            <h1 className="mcq-title text-center mb-5">
                <span className="mcq-red">MCQ</span>{" "}
                <span className="mcq-blue">Questions</span>
            </h1>

            {questions.map((q) => (
                <div className="mcq-card mb-4" key={q.id}>
                    <p className="question-text">
                        {q.id}. {q.text}
                    </p>

                    <div className="row">
                        {q.options.map((opt, index) => (
                            <div className="col-md-6 mb-3" key={index}>
                                <label className="option-label">
                                    <input
                                        type="radio"
                                        name={`question-${q.id}`}   // ✅ unique group per question
                                        value={opt}                 // ✅ unique value per option
                                        checked={answers[q.id] === opt}
                                        onChange={() => handleChange(q.id, opt)}
                                    />
                                    <span className="ms-2">{opt}</span>
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            <div className="text-center mt-5">
                <button className="submit-btn" onClick={handleSubmit}>
                    Submit
                </button>
            </div>
        </div>
    );
}
