import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';
export default ()=>(
<Router>
 <Routes>
  <Route path='/' element={<QuizPage/>}/>
  <Route path='/result' element={<ResultPage/>}/>
 </Routes>
</Router>
);