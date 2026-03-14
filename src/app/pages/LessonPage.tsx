import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Progress } from "../components/ui/progress";

const lessonContent = {
  concept: {
    title: "Understanding Loops in Python",
    content: "Loops allow you to repeat code multiple times. The 'for' loop iterates over a sequence, while the 'while' loop continues until a condition is false.",
    code: `for i in range(5):
    print(i)

# Output: 0, 1, 2, 3, 4`,
  },
  quiz: [
    {
      question: "What does a 'for' loop do?",
      options: [
        "Executes code once",
        "Repeats code for each item in a sequence",
        "Stops the program",
        "Deletes variables",
      ],
      correct: 1,
    },
    {
      question: "Which keyword is used to exit a loop early?",
      options: ["stop", "exit", "break", "end"],
      correct: 2,
    },
  ],
  exercise: {
    title: "Mini Exercise",
    description: "Write a loop that prints numbers from 1 to 10",
    hint: "Use range(1, 11) in your for loop",
  },
};

export function LessonPage() {
  const navigate = useNavigate();
  const { subject } = useParams();
  const [step, setStep] = useState<"concept" | "quiz" | "exercise" | "complete">("concept");
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);

  const handleQuizSubmit = () => {
    const correctAnswers = quizAnswers.filter(
      (answer, index) => answer === lessonContent.quiz[index].correct
    ).length;
    const earnedXp = correctAnswers * 15;
    setXpEarned(earnedXp);
    setShowResults(true);
  };

  const handleContinue = () => {
    if (step === "concept") {
      setStep("quiz");
    } else if (step === "quiz" && showResults) {
      setStep("exercise");
    } else if (step === "exercise") {
      setStep("complete");
      setXpEarned(xpEarned + 20); // Add XP for completing exercise
    }
  };

  const handleComplete = () => {
    navigate("/app/learn");
  };

  const getProgress = () => {
    switch (step) {
      case "concept": return 25;
      case "quiz": return 50;
      case "exercise": return 75;
      case "complete": return 100;
      default: return 0;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => navigate("/app/learn")}
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              ← Back
            </button>
            <span className="text-sm text-neutral-600 dark:text-neutral-400">
              Step {step === "concept" ? 1 : step === "quiz" ? 2 : step === "exercise" ? 3 : 4} of 4
            </span>
          </div>
          <Progress value={getProgress()} className="h-2" />
        </div>

        <AnimatePresence mode="wait">
          {/* Concept Step */}
          {step === "concept" && (
            <motion.div
              key="concept"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card className="p-6 mb-6">
                <h2 className="text-2xl mb-4 text-neutral-900 dark:text-white">
                  {lessonContent.concept.title}
                </h2>
                <p className="text-neutral-700 dark:text-neutral-300 mb-6">
                  {lessonContent.concept.content}
                </p>
                <div className="bg-neutral-900 dark:bg-neutral-950 p-4 rounded-lg">
                  <pre className="text-sm text-green-400 overflow-x-auto">
                    <code>{lessonContent.concept.code}</code>
                  </pre>
                </div>
              </Card>
              <Button onClick={handleContinue} className="w-full">
                Continue to Quiz →
              </Button>
            </motion.div>
          )}

          {/* Quiz Step */}
          {step === "quiz" && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card className="p-6 mb-6">
                <h2 className="text-2xl mb-6 text-neutral-900 dark:text-white">Quick Quiz</h2>
                
                <div className="space-y-6">
                  {lessonContent.quiz.map((q, qIndex) => (
                    <div key={qIndex}>
                      <p className="mb-3 text-neutral-900 dark:text-white">
                        {qIndex + 1}. {q.question}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((option, oIndex) => (
                          <button
                            key={oIndex}
                            onClick={() => {
                              const newAnswers = [...quizAnswers];
                              newAnswers[qIndex] = oIndex;
                              setQuizAnswers(newAnswers);
                            }}
                            disabled={showResults}
                            className={`w-full p-3 text-left rounded-lg border transition-colors ${
                              showResults
                                ? oIndex === q.correct
                                  ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                                  : quizAnswers[qIndex] === oIndex
                                  ? "border-red-500 bg-red-50 dark:bg-red-950/20"
                                  : "border-neutral-200 dark:border-neutral-700"
                                : quizAnswers[qIndex] === oIndex
                                ? "border-blue-600 bg-blue-50 dark:bg-blue-950/20"
                                : "border-neutral-200 dark:border-neutral-700 hover:border-blue-400"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {showResults && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg"
                  >
                    <p className="text-blue-900 dark:text-blue-100">
                      Great job! You earned {xpEarned} XP! 🎉
                    </p>
                  </motion.div>
                )}
              </Card>

              {!showResults ? (
                <Button
                  onClick={handleQuizSubmit}
                  className="w-full"
                  disabled={quizAnswers.length !== lessonContent.quiz.length}
                >
                  Submit Quiz
                </Button>
              ) : (
                <Button onClick={handleContinue} className="w-full">
                  Continue to Exercise →
                </Button>
              )}
            </motion.div>
          )}

          {/* Exercise Step */}
          {step === "exercise" && (
            <motion.div
              key="exercise"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card className="p-6 mb-6">
                <h2 className="text-2xl mb-4 text-neutral-900 dark:text-white">
                  {lessonContent.exercise.title}
                </h2>
                <p className="text-neutral-700 dark:text-neutral-300 mb-4">
                  {lessonContent.exercise.description}
                </p>
                <div className="bg-neutral-100 dark:bg-neutral-900 p-3 rounded-lg mb-4">
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    💡 Hint: {lessonContent.exercise.hint}
                  </p>
                </div>
                <textarea
                  className="w-full h-32 p-3 bg-neutral-900 dark:bg-neutral-950 text-green-400 font-mono text-sm rounded-lg"
                  placeholder="# Write your code here..."
                />
              </Card>
              <Button onClick={handleContinue} className="w-full">
                Submit Exercise →
              </Button>
            </motion.div>
          )}

          {/* Complete Step */}
          {step === "complete" && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                className="inline-block mb-6"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
              </motion.div>

              <h2 className="text-3xl mb-4 text-neutral-900 dark:text-white">
                Lesson Complete! 🎉
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-2">
                You earned {xpEarned} XP!
              </p>
              <p className="text-neutral-500 dark:text-neutral-500 mb-8">
                Keep up the great work and continue to the next lesson.
              </p>

              <Card className="p-6 mb-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
                <div className="flex items-center justify-center gap-4">
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                  <div className="text-left">
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Achievement Unlocked</p>
                    <p className="text-lg text-neutral-900 dark:text-white">Loop Master</p>
                  </div>
                </div>
              </Card>

              <Button onClick={handleComplete} className="w-full">
                Back to Learning
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
