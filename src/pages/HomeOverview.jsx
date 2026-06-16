import React from 'react';
import { Link } from 'react-router-dom';
import mockJobsData from '../data/mockJobs.json';

const HomeOverview = ({ searchQuery }) => {
  // Filter the jobs array dynamically based on title, company name, or location keywords
  const filteredJobs = mockJobsData.filter((job) => {
    const query = searchQuery.toLowerCase();
    return (
      job.title.toLowerCase().includes(query) ||
      job.companyName.toLowerCase().includes(query) ||
      job.location.toLowerCase().includes(query)
    );
  });

  return (
    <div className="max-w-3xl mx-auto py-6 px-4">
      <h2 className="text-xl font-bold mb-6 text-gray-900 tracking-tight">
        {searchQuery ? `Search Results for "${searchQuery}"` : 'Trending Openings in Ahmedabad'}
      </h2>
      
      <div className="space-y-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <Link 
              key={job.id} 
              to={`/job/${job.id}`} 
              className="block p-5 bg-white border border-gray-200/60 rounded-xl shadow-xs hover:border-[#007a5a] transition-all group animate-fade-in"
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-bold text-gray-900 group-hover:text-[#007a5a] transition-colors text-base mb-1">
                    {job.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium mb-3">{job.companyName}</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-400 font-medium">
                    <span>📍 {job.location.split(',')[0]}</span>
                    <span>•</span>
                    <span>💼 {job.experience}</span>
                    <span>•</span>
                    <span>💵 {job.salaryRange.split(' ')[0]}</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center font-bold text-gray-400 group-hover:text-[#007a5a] transition-colors shrink-0">
                  {job.companyName.charAt(0)}
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200/60 p-6">
            <p className="text-sm text-gray-400 font-medium">No jobs match your search criteria. Try typing "React", "Node", or "Designer".</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeOverview;