// export default ()=> 'Result Page Placeholder';
// frontend/src/pages/ResultPage.jsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function ResultPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || !state.review) {
    return (
      <div style={{ padding: 20 }}>
        <div>No result data available.</div>
        <button style={{ marginTop: 10 }} onClick={() => navigate('/')}>Go to Quiz</button>
      </div>
    );
  }

  const { review } = state;
  const total = review.length;
  const score = review.reduce((acc, r) => acc + ((r.selectedIndex === r.correctIndex) ? 1 : 0), 0);

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <h1>Result</h1>
      <div style={{ fontSize: 18, marginBottom: 10 }}>
        Score: <strong>{score}</strong> / {total}
      </div>

      <div>
        {review.map((r, idx) => {
          const selectedText = r.selectedIndex === null || r.selectedIndex === undefined ? 'No answer' : r.options[r.selectedIndex].text;
          const correctText = r.options[r.correctIndex].text;
          const isCorrect = r.selectedIndex === r.correctIndex;

          return (
            <div key={r.id} style={{ margin: '14px 0', padding: 12, borderRadius: 6, border: '1px solid #eee' }}>
              <div style={{ fontWeight: 700 }}>{idx + 1}. {r.question}</div>
              <div style={{ marginTop: 8 }}>Your answer: <b>{selectedText}</b></div>
              <div>Correct answer: <b>{correctText}</b></div>
              <div>Status: <b>{isCorrect ? 'Correct' : 'Wrong'}</b></div>
              {!isCorrect && r.explanation && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ fontWeight: 700 }}>Explanation:</div>
                  <div>{r.explanation}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 16 }}>
        <button onClick={() => navigate('/')} style={{ padding: '8px 12px', borderRadius: 6 }}>Retake Quiz</button>
      </div>
    </div>
  );
}
