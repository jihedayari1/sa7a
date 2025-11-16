import React, { useState } from 'react';
import mockQuestions from '../data/mockQuestions';

export default function Mock() {
  const [started, setStarted] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [history, setHistory] = useState([]);

  const questions = mockQuestions;

  const startInterview = () => {
    setStarted(true);
    setQuestion(questions[Math.floor(Math.random() * questions.length)]);
    setAnswer('');
    setHistory([]);
  };

  const nextQuestion = () => {
    setHistory([...history, { question, answer }]);
    setQuestion(questions[Math.floor(Math.random() * questions.length)]);
    setAnswer('');
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold text-cyan-300 mb-6 text-center">Mock Interview Practice</h2>
      {!started ? (
        <div className="flex flex-col items-center">
          <p className="mb-4 text-cyan-100">Practice common interview questions and get ready for your next job!</p>
          <button
            className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25"
            onClick={startInterview}
          >
            Start Mock Interview
          </button>
        </div>
      ) : (
        <div>
          <div className="mb-6">
            <div className="text-lg font-semibold text-cyan-200 mb-2">Question:</div>
            <div className="bg-white/5 rounded-xl p-4 text-cyan-100 mb-4">{question}</div>
            <textarea
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-cyan-100 border border-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all mb-4"
              rows={4}
              placeholder="Type your answer here..."
              value={answer}
              onChange={e => setAnswer(e.target.value)}
            />
            <button
              className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25"
              onClick={nextQuestion}
              disabled={!answer.trim()}
            >
              Next Question
            </button>
          </div>
          {history.length > 0 && (
            <div className="mt-8">
              <h3 className="text-cyan-300 font-semibold mb-2">Your Previous Answers</h3>
              <ul className="space-y-4">
                {history.map((item, idx) => (
                  <li key={idx} className="bg-white/5 rounded-lg p-3">
                    <div className="text-cyan-200 font-medium mb-1">{item.question}</div>
                    <div className="text-cyan-100">{item.answer}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
