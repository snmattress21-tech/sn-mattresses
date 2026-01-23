import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, IndianRupee, Calendar, Percent } from "lucide-react";
import { Button } from "../ui/button";
import { Slider } from "../ui/slider";

const EMICalculator = ({ productPrice = 20000, onClose }) => {
  const [principal, setPrincipal] = useState(productPrice);
  const [tenure, setTenure] = useState(6);
  const [interestRate, setInterestRate] = useState(0); // 0% for no-cost EMI

  const tenureOptions = [3, 6, 9, 12, 18, 24];

  const emiDetails = useMemo(() => {
    const r = interestRate / 12 / 100;
    const n = tenure;
    
    let emi;
    if (r === 0) {
      emi = principal / n;
    } else {
      emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }

    const totalAmount = emi * n;
    const totalInterest = totalAmount - principal;

    return {
      emi: Math.round(emi),
      totalAmount: Math.round(totalAmount),
      totalInterest: Math.round(totalInterest)
    };
  }, [principal, tenure, interestRate]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Calculator className="w-6 h-6" />
            <h2 className="text-2xl font-bold">EMI Calculator</h2>
          </div>
          <p className="text-emerald-100">Plan your purchase with easy EMIs</p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Price Input */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
              <IndianRupee className="w-4 h-4" />
              Mattress Price
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Tenure Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
              <Calendar className="w-4 h-4" />
              Select Tenure (Months)
            </label>
            <div className="grid grid-cols-6 gap-2">
              {tenureOptions.map((t) => (
                <button
                  key={t}
                  onClick={() => setTenure(t)}
                  className={`py-2 rounded-lg font-medium transition-all ${
                    tenure === t
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
              <Percent className="w-4 h-4" />
              Interest Rate: {interestRate}%
              {interestRate === 0 && (
                <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                  No-Cost EMI
                </span>
              )}
            </label>
            <Slider
              value={[interestRate]}
              onValueChange={(value) => setInterestRate(value[0])}
              max={24}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0% (No Cost)</span>
              <span>24%</span>
            </div>
          </div>

          {/* Results */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-600 mb-1">Your Monthly EMI</p>
              <p className="text-4xl font-bold text-blue-600">
                ₹{emiDetails.emi.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">for {tenure} months</p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-blue-200">
              <div className="text-center">
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="text-lg font-semibold text-gray-900">
                  ₹{emiDetails.totalAmount.toLocaleString()}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Interest</p>
                <p className={`text-lg font-semibold ${
                  emiDetails.totalInterest === 0 ? "text-green-600" : "text-gray-900"
                }`}>
                  {emiDetails.totalInterest === 0 ? "FREE" : `₹${emiDetails.totalInterest.toLocaleString()}`}
                </p>
              </div>
            </div>
          </div>

          {/* Bank Partners */}
          <div className="text-center text-sm text-gray-500">
            <p className="mb-2">Available on all major credit cards & banks</p>
            <div className="flex items-center justify-center gap-4 text-gray-400">
              <span className="font-semibold">HDFC</span>
              <span>•</span>
              <span className="font-semibold">ICICI</span>
              <span>•</span>
              <span className="font-semibold">SBI</span>
              <span>•</span>
              <span className="font-semibold">Axis</span>
            </div>
          </div>

          <Button
            onClick={onClose}
            className="w-full bg-blue-600 hover:bg-blue-700 py-6"
          >
            Got It!
          </Button>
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

export default EMICalculator;
