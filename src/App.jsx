import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomeOverview from './pages/HomeOverview';
import JobDetailsPage from './pages/JobDetailsPage';

function App() {
  // 1. Create a state variable to hold the search query text globally
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <Router>
      <div className="min-h-screen bg-[#f8f9fa] text-gray-900 antialiased font-sans">
        
        {/* Universal Sticky Site Header */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-3 sticky top-0 z-50 shadow-xs">
          <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
            
            {/* Left Brand Area */}
            <div className="flex items-center gap-8">
              <Link to="/" onClick={() => setSearchQuery('')} className="text-xl font-black text-[#007a5a] tracking-tighter">
                apna
              </Link>
              <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-gray-500">
                <Link to="/" onClick={() => setSearchQuery('')} className="hover:text-gray-900 flex items-center gap-0.5">Jobs <span className="text-[8px]">▼</span></Link>
                <span className="hover:text-gray-900 cursor-pointer flex items-center gap-1">Job Prep <span className="bg-orange-500 text-white text-[8px] px-1 rounded-xs font-bold">NEW</span></span>
                <span className="hover:text-gray-900 cursor-pointer flex items-center gap-1">Contests <span className="bg-orange-500 text-white text-[8px] px-1 rounded-xs font-bold">NEW</span></span>
              </nav>
            </div>

            {/* Center Functional Search Box */}
            <div className="flex-1 max-w-xs">
              <div className="relative">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)} // 2. Update search state on change
                  placeholder="Search openings (e.g. React)..." 
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg py-1.5 px-3 pl-8 text-xs focus:outline-none focus:border-[#007a5a] transition-colors"
                />
                <span className="absolute left-2.5 top-2.5 text-gray-400 text-xs">🔍</span>
              </div>
            </div>

            {/* Right Authenticated Options */}
            <div className="flex items-center gap-4 text-xs font-bold">
              <span className="text-[#007a5a] cursor-pointer hover:underline hidden sm:inline">Employer Login</span>
              <button className="bg-[#007a5a] hover:bg-[#006449] text-white px-3.5 py-2 rounded-lg transition-colors cursor-pointer shadow-xs">
                Candidate Login
              </button>
            </div>

          </div>
        </header>

        {/* Pass the searchQuery down as a prop to your homepage component */}
        <main>
          <Routes>
            <Route path="/" element={<HomeOverview searchQuery={searchQuery} />} />
            <Route path="/job/:jobId" element={<JobDetailsPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;