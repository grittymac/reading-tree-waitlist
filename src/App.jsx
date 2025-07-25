import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-8">
      {/* Header */}
      <header className="w-full text-center mb-8 px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-green-900 mb-2">Reading Tree</h1>
        <p className="text-lg sm:text-xl text-green-700 font-medium">Grow with every page.</p>
      </header>

      {/* Screenshot Placeholder */}
      <div className="w-full flex justify-center mb-8 px-4">
        <div className="w-64 h-40 bg-green-200 border-4 border-green-400 rounded-lg flex items-center justify-center text-green-700 text-lg font-semibold shadow-inner">
          Screenshot<br />Placeholder
        </div>
      </div>

      {/* Features */}
      <section className="w-full mb-10 px-4">
        <ul className="space-y-4 max-w-2xl mx-auto">
          <li className="flex items-start">
            <span className="inline-block w-8 h-8 bg-green-300 rounded-full flex items-center justify-center mr-3 text-green-900 font-bold text-xl">🌱</span>
            <span className="text-green-900 text-base sm:text-lg">Read with friends and grow your own digital tree together.</span>
          </li>
          <li className="flex items-start">
            <span className="inline-block w-8 h-8 bg-green-300 rounded-full flex items-center justify-center mr-3 text-green-900 font-bold text-xl">📚</span>
            <span className="text-green-900 text-base sm:text-lg">Track your reading progress and unlock new tree stages as you read more.</span>
          </li>
          <li className="flex items-start">
            <span className="inline-block w-8 h-8 bg-green-300 rounded-full flex items-center justify-center mr-3 text-green-900 font-bold text-xl">🌳</span>
            <span className="text-green-900 text-base sm:text-lg">Compete or collaborate with friends to see whose tree grows the tallest!</span>
          </li>
        </ul>
      </section>

      {/* Signup Form */}
      <section className="w-full bg-white rounded-xl shadow-lg p-6 flex flex-col items-center max-w-md mx-auto px-4">
        <form
          action="https://formspree.io/f/mrblqepy"
          method="POST"
          className="w-full flex flex-col items-center"
        >
          <input type="hidden" name="_subject" value="Reading Tree Waitlist Signup" />
          <label htmlFor="name" className="sr-only">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your name"
            className="w-full px-4 py-3 mb-4 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-green-900 bg-green-50 placeholder-green-400"
          />
          <label htmlFor="email" className="sr-only">Email address</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="Enter your email"
            className="w-full px-4 py-3 mb-4 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-green-900 bg-green-50 placeholder-green-400"
          />
          <button
            type="submit"
            className="w-full py-4 bg-green-600 hover:bg-green-700 text-white text-xl font-bold rounded-lg shadow-md transition-colors mb-2"
          >
            Join the Waitlist
          </button>
        </form>
        <p className="text-green-500 text-xs mt-2">No spam, ever. Unsubscribe anytime.</p>
      </section>
    </div>
  );
}

export default App;
