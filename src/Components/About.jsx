import React from "react";

export default function About() {
  return (
    <div className="container my-5">
      <div className="row justify-content-center">

        {/* PAGE TITLE */}
        <div className="col-12 text-center mb-4">
          <h1 style={{ fontWeight: 800, fontSize: "42px" }}>
            About <span className="mcq-blue">Code</span>
            <span className="text-danger">Arena</span>
          </h1>
          <p className="text-muted mt-2" style={{ fontSize: "18px" }}>
            Empowering students through hands-on coding and real-world challenges
          </p>
        </div>

        {/* CONTENT */}
        <div className="col-12 col-lg-10">
          <div className="card border-0 shadow-sm p-4 p-md-5">

            <p style={{ fontSize: "17px", lineHeight: "1.8" }}>
              <strong>CodeArena</strong> is an innovative learning platform launched by
              <strong> Codegnan Institute</strong> with the mission of transforming how
              students learn programming and problem-solving skills. It is designed to
              bridge the gap between theoretical knowledge and real-world application.
            </p>

            <p style={{ fontSize: "17px", lineHeight: "1.8" }}>
              At CodeArena, students can practice coding problems, attempt MCQs, and solve
              real-time programming challenges across multiple languages such as Python,
              Java, and JavaScript. The platform encourages logical thinking, clean coding
              practices, and confidence in tackling technical interviews.
            </p>

            <p style={{ fontSize: "17px", lineHeight: "1.8" }}>
              Codegnan Institute launched CodeArena to provide students with a
              <strong> structured, interactive, and industry-aligned environment</strong>
              where they can continuously improve their skills, track their progress, and
              prepare effectively for placements and competitive exams.
            </p>

            <p style={{ fontSize: "17px", lineHeight: "1.8" }}>
              Whether you are a beginner learning the basics or an advanced learner aiming
              to master problem-solving, CodeArena serves as a complete practice hub that
              supports your learning journey at every stage.
            </p>

            {/* HIGHLIGHTS */}
            <div className="row mt-4">
              <div className="col-md-6 mb-3">
                <h5 className="text-primary">🚀 What CodeArena Offers</h5>
                <ul style={{ fontSize: "16px", lineHeight: "1.8" }}>
                  <li>Curated coding challenges and MCQs</li>
                  <li>Multi-language problem solving</li>
                  <li>Real-world coding scenarios</li>
                  <li>Interview and placement preparation</li>
                </ul>
              </div>

              <div className="col-md-6 mb-3">
                <h5 className="text-primary">🎯 Our Vision</h5>
                <p style={{ fontSize: "16px", lineHeight: "1.8" }}>
                  To create a strong foundation for students by combining practical
                  learning, consistent practice, and industry-relevant skills that lead
                  to successful careers in technology.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
