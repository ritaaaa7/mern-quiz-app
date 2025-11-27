export const fetchQuestions = async () => {
 const res = await fetch('http://localhost:5000/api/questions');
 if (!res.ok) throw new Error('Failed');
 return res.json();
};