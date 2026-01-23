import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ChevronRight, RotateCcw, Star } from "lucide-react";
import { Button } from "../ui/button";
import { sleepQuizQuestions, products, categories } from "../../data/mock";

const SleepQuiz = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [recommendations, setRecommendations] = useState([]);

  const handleAnswer = (questionId, value) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    if (currentStep < sleepQuizQuestions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      // Calculate recommendations
      calculateRecommendations(newAnswers);
    }
  };

  const calculateRecommendations = (ans) => {
    let recommendedCategories = [];
    
    // Logic based on answers
    if (ans[2] === "back" || ans[2] === "both") {
      recommendedCategories.push("orthopedic");
    }
    if (ans[3] === "soft") {
      recommendedCategories.push("super-soft", "memory-foam");
    } else if (ans[3] === "medium") {
      recommendedCategories.push("memory-foam", "latex");
    } else if (ans[3] === "firm" || ans[3] === "extra-firm") {
      recommendedCategories.push("orthopedic", "hr-foam");
    }
    if (ans[1] === "side") {
      recommendedCategories.push("memory-foam", "pocket-spring");
    }
    if (ans[4] === "budget") {
      recommendedCategories.push("sn-regular", "spring");
    } else if (ans[4] === "luxury") {
      recommendedCategories.push("pocket-spring", "latex");
    }

    // Get unique categories
    recommendedCategories = [...new Set(recommendedCategories)];
    if (recommendedCategories.length === 0) {
      recommendedCategories = ["memory-foam", "orthopedic"];
    }

    // Filter products
    const recommended = products
      .filter(p => p.type === "mattress" && recommendedCategories.includes(p.category))
      .slice(0, 3);

    setRecommendations(recommended);
    setShowResults(true);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
    setRecommendations([]);
  };

  const currentQuestion = sleepQuizQuestions[currentStep];
  const progress = ((currentStep + 1) / sleepQuizQuestions.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-6 h-6" />
            <h2 className="text-2xl font-bold">Sleep Quiz</h2>
          </div>
          <p className="text-blue-100">Find your perfect mattress in 60 seconds!</p>
          
          {!showResults && (
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Question {currentStep + 1} of {sleepQuizQuestions.length}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-blue-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-white rounded-full"
                />
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <AnimatePresence mode="wait">
            {!showResults ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  {currentQuestion.question}
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {currentQuestion.options.map((option) => (
                    <motion.button
                      key={option.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(currentQuestion.id, option.value)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        answers[currentQuestion.id] === option.value
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-blue-300"
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{option.icon}</span>
                      <span className="font-medium text-gray-900">{option.label}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Your Perfect Match!</h3>
                  <p className="text-gray-500">Based on your preferences, we recommend:</p>
                </div>

                <div className="space-y-4">
                  {recommendations.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          {index === 0 && (
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                              Best Match
                            </span>
                          )}
                        </div>
                        <h4 className="font-semibold text-gray-900">{product.name}</h4>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span>{product.rating}</span>
                          </div>
                          <span className="text-gray-400">|</span>
                          <span className="text-blue-600 font-semibold">₹{product.price.toLocaleString()}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </motion.div>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  <Button
                    variant="outline"
                    onClick={resetQuiz}
                    className="flex-1"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Retake Quiz
                  </Button>
                  <Button
                    onClick={onClose}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    View Products
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
        >
          ×
        </button>
      </motion.div>
    </div>
  );
};

export default SleepQuiz;
