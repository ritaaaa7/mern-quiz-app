// export default ()=> 'Quiz Page Placeholder';
// frontend/src/pages/QuizPage.jsx
// import "./Quiz.css";
// import React, { useEffect, useState, useRef } from 'react';
// import { fetchQuestions } from '../utils/api';
// import { useNavigate } from 'react-router-dom';

// export default function QuizPage() {
//   const [questions, setQuestions] = useState([]);
//   const [answers, setAnswers] = useState({}); // { questionId: selectedIndex }
//   const [loading, setLoading] = useState(true);
//   const [timeLeft, setTimeLeft] = useState(10 * 60); // seconds (10 minutes)
//   const navigate = useNavigate();
//   const timerRef = useRef(null);

//   useEffect(() => {
//     let mounted = true;
//     fetchQuestions()
//       .then((data) => {
//         if (!mounted) return;
//         setQuestions(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error('Error fetching questions', err);
//         alert('Could not load questions. Ensure backend is running at http://localhost:5000');
//         setLoading(false);
//       });
//     return () => { mounted = false; };
//   }, []);

//   useEffect(() => {
//     // start timer only after questions loaded
//     if (questions.length === 0) return;
//     if (timerRef.current) clearInterval(timerRef.current);

//     timerRef.current = setInterval(() => {
//       setTimeLeft((t) => {
//         if (t <= 1) {
//           clearInterval(timerRef.current);
//           handleSubmit();
//           return 0;
//         }
//         return t - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timerRef.current);
//   }, [questions]);

//   const selectOption = (qId, idx) => {
//     setAnswers((prev) => ({ ...prev, [qId]: idx }));
//   };

//   const handleSubmit = () => {
//     const review = questions.map((q) => ({
//       id: q._id || q.id,
//       question: q.question,
//       options: q.options,
//       correctIndex: q.correctIndex,
//       selectedIndex: answers[q._id || q.id] ?? null,
//       explanation: q.explanation
//     }));

//     navigate('/result', { state: { review } });
//   };

//   const formatTime = (sec) => {
//     const m = Math.floor(sec / 60).toString().padStart(2, '0');
//     const s = (sec % 60).toString().padStart(2, '0');
//     return `${m}:${s}`;
//   };

//   if (loading) {
//     return <div style={{ padding: 20 }}>Loading questions...</div>;
//   }

//   if (!questions.length) {
//     return (
//       <div style={{ padding: 20 }}>
//         <h2>No questions available</h2>
//         <p>Make sure your backend is running and seeded (see backend/seedQuestions.js).</p>
//       </div>
//     );
//   }

//   return (
//     <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
//       <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//         <h1>Quiz</h1>
//         <div style={{ fontSize: 18, fontWeight: '600' }}>Timer: {formatTime(timeLeft)}</div>
//       </header>

//       <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
//         {questions.map((q, idx) => {
//           const qId = q._id || q.id;
//           return (
//             <div key={qId} style={{ margin: '18px 0', padding: 14, borderRadius: 6, border: '1px solid #e0e0e0' }}>
//               <div style={{ marginBottom: 8, fontWeight: 600 }}>{idx + 1}. {q.question}</div>
//               <div>
//                 {q.options.map((opt, i) => (
//                   <label key={i} style={{ display: 'block', marginTop: 8, cursor: 'pointer' }}>
//                     <input
//                       type="radio"
//                       name={`q-${qId}`}
//                       checked={answers[qId] === i}
//                       onChange={() => selectOption(qId, i)}
//                       style={{ marginRight: 8 }}
//                     />
//                     {opt.text}
//                   </label>
//                 ))}
//               </div>
//             </div>
//           );
//         })}

//         <div style={{ marginTop: 12 }}>
//           <button type="submit" style={{ padding: '10px 16px', borderRadius: 6, cursor: 'pointer' }}>
//             Submit Quiz
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

import "../Quiz.css";
import React, { useEffect, useState, useRef } from "react";
import { fetchQuestions } from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes in seconds
  const navigate = useNavigate();
  const timerRef = useRef(null);

  // Fetch questions
  useEffect(() => {
    let mounted = true;
    fetchQuestions()
      .then((data) => {
        if (!mounted) return;
        setQuestions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching questions", err);
        alert("Could not load questions. Ensure backend is running at http://localhost:5000");
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Timer logic
  useEffect(() => {
    if (questions.length === 0) return;
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleSubmit();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [questions]);

  const selectOption = (qId, idx) => {
    setAnswers((prev) => ({ ...prev, [qId]: idx }));
  };

  const handleSubmit = () => {
    const review = questions.map((q) => ({
      id: q._id || q.id,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      selectedIndex: answers[q._id || q.id] ?? null,
      explanation: q.explanation,
    }));

    navigate("/result", { state: { review } });
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  if (loading) return <div className="loading">Loading questions...</div>;

  if (!questions.length) {
    return (
      <div className="container">
        <h2>No questions available</h2>
        <p>Make sure your backend is running and seeded.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <header>
        <h1>Quiz</h1>
        <div className="timer">Timer: {formatTime(timeLeft)}</div>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        {questions.map((q, idx) => {
          const qId = q._id || q.id;

          return (
            <div key={qId} className="question-box">
              <div className="question-text">
                {idx + 1}. {q.question}
              </div>

              <div>
                {q.options.map((opt, i) => (
                  <label key={i} className="option-label">
                    <input
                      type="radio"
                      name={`q-${qId}`}
                      checked={answers[qId] === i}
                      onChange={() => selectOption(qId, i)}
                    />
                    {opt.text}
                  </label>
                ))}
              </div>
            </div>
          );
        })}

        <button type="submit" className="submit-btn">
          Submit Quiz
        </button>
      </form>
    </div>
  );
}
