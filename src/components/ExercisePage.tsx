import React, { useState } from 'react';
import { Page } from '../data/pages';
import { CheckCircle, XCircle, HelpCircle } from 'lucide-react';

interface ExercisePageProps {
  page: Page;
  pageNumber: number;
}

const ExercisePage: React.FC<ExercisePageProps> = ({ page, pageNumber }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = () => {
    if (selectedAnswer) {
      setShowResult(true);
    }
  };

  const isCorrect = selectedAnswer === page.content.exercise?.answer;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 min-h-[600px]">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-purple-600 font-medium bg-purple-50 px-3 py-1 rounded-full">
            Exercise {pageNumber}
          </span>
          <HelpCircle className="w-6 h-6 text-gray-400" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{page.title}</h1>
      </div>

      {page.content.exercise && (
        <div className="space-y-8">
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-lg border border-purple-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Question</h3>
            <p className="text-lg text-gray-700">{page.content.exercise.question}</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-800">Choose your answer:</h3>
            {page.content.exercise.options?.map((option, index) => (
              <label
                key={index}
                className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedAnswer === option
                    ? showResult
                      ? isCorrect && selectedAnswer === option
                        ? 'border-green-400 bg-green-50'
                        : selectedAnswer === option
                        ? 'border-red-400 bg-red-50'
                        : 'border-gray-200 bg-white'
                      : 'border-blue-400 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="answer"
                    value={option}
                    checked={selectedAnswer === option}
                    onChange={(e) => !showResult && setSelectedAnswer(e.target.value)}
                    className="text-blue-600"
                    disabled={showResult}
                  />
                  <span className="text-gray-800 font-mono">{option}</span>
                  {showResult && option === page.content.exercise.answer && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                  {showResult && selectedAnswer === option && option !== page.content.exercise.answer && (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
              </label>
            ))}
          </div>

          {!showResult && (
            <button
              onClick={handleSubmit}
              disabled={!selectedAnswer}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              Submit Answer
            </button>
          )}

          {showResult && (
            <div className={`p-6 rounded-lg border-2 ${
              isCorrect ? 'border-green-400 bg-green-50' : 'border-orange-400 bg-orange-50'
            }`}>
              <div className="flex items-center space-x-2 mb-3">
                {isCorrect ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : (
                  <XCircle className="w-6 h-6 text-orange-600" />
                )}
                <h3 className={`text-lg font-semibold ${
                  isCorrect ? 'text-green-800' : 'text-orange-800'
                }`}>
                  {isCorrect ? 'Correct!' : 'Not quite right'}
                </h3>
              </div>
              
              {page.content.exercise.explanation && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Explanation:</h4>
                  <p className="text-gray-700">{page.content.exercise.explanation}</p>
                </div>
              )}

              <button
                onClick={() => {
                  setSelectedAnswer('');
                  setShowResult(false);
                }}
                className="mt-4 text-blue-600 hover:text-blue-800 font-semibold"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ExercisePage;