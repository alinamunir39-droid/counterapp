import React, { useState, useMemo, useReducer } from 'react';
import { Plus, Minus, RotateCcw } from 'lucide-react';

// Reducer function
const counterReducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + action.payload };
    case 'DECREMENT':
      return { count: state.count - action.payload };
    case 'RESET':
      return { count: 0 };
    default:
      return state;
  }
};

export default function CounterApp() {
  // Step control
  const [step, setStep] = useState(1);

  // Counter state
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  // Even / Odd check
  const isEven = useMemo(() => {
    return state.count % 2 === 0;
  }, [state.count]);

  // Stats
  const stats = useMemo(() => {
    return {
      square: state.count * state.count,
      double: state.count * 2,
    };
  }, [state.count]);

  return (
    <div className="min-h-screen bg-gradient from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Counter 
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          React Hooks 
        </p>

        {/* Counter */}
        <div className="bg-gradient-to from-blue-500 to-purple-600 rounded-2xl p-8 mb-6">
          <div className="text-center text-white text-6xl font-bold">
            {state.count}
          </div>
          <div className="text-center text-purple-100 text-sm mt-2">
            {isEven ? '✓ Even Number' : '✗ Odd Number'}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {stats.square}
            </div>
            <div className="text-xs text-gray-600">Square</div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {stats.double}
            </div>
            <div className="text-xs text-gray-600">Double</div>
          </div>
        </div>

        {/* Step */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Step: {step}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => dispatch({ type: 'DECREMENT', payload: step })}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition"
          >
            <Minus size={20} />
            -{step}
          </button>

          <button
            onClick={() => dispatch({ type: 'RESET' })}
            className="bg-purple-500 hover:bg-gray-600 text-white px-4 py-3 rounded-xl transition"
          >
            <RotateCcw size={20} />
          </button>

          <button
            onClick={() => dispatch({ type: 'INCREMENT', payload: step })}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition"
          >
            <Plus size={20} />
            +{step}
          </button>
        </div>

        

      </div>
    </div>
  );
}
