import React from 'react';
import { Link } from 'react-router-dom';
import mockJobsData from '../data/mockJobs.json';

const RelatedJobs = ({ currentJobId }) => {
  const relatedJobs = mockJobsData.filter(job => job.id !== currentJobId);

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs mt-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Related Jobs You Might Like</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {relatedJobs.map((job) => (
          <Link 
            key={job.id} 
            to={`/job/${job.id}`} 
            className="block p-4 border border-gray-100 rounded-xl hover:border-emerald-500 transition-all bg-gray-50/50 hover:bg-white group"
          >
            <h4 className="font-bold text-gray-900 group-hover:text-emerald-600 transition-colors text-sm mb-1">
              {job.title}
            </h4>
            <p className="text-xs text-gray-500 font-medium mb-2">{job.companyName}</p>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span>📍 {job.location.split(',')[0]}</span>
              <span>•</span>
              <span>💵 {job.salary.split(' / ')[0]}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedJobs;