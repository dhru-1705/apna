import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import mockJobsData from '../data/mockJobs.json';

const JobDetailsPage = () => {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    const selectedJob = mockJobsData.find(j => j.id === jobId);
    setJob(selectedJob);
    window.scrollTo(0, 0); // Resets view position when changing details context
  }, [jobId]);

  if (!job) {
    return <div className="text-center py-12 text-gray-500">Loading job details...</div>;
  }

  // Related jobs filter loop logic
  const similarJobs = mockJobsData.filter(j => j.id !== jobId);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 bg-[#f8f9fa] min-h-screen">
      
      {/* 2-Column Responsive Grid Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* LEFT COLUMN: Main Job Details Content Blocks */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Main Card Viewport */}
          <div className="bg-white p-6 rounded-xl border border-gray-200/60 shadow-xs">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-[#1e3a8a] text-white rounded-lg flex items-center justify-center font-bold text-lg shrink-0">
                {job.companyName.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{job.title}</h2>
                <p className="text-sm text-gray-400 font-medium">{job.companyName}</p>
              </div>
            </div>

            <div className="space-y-1 mb-4 text-xs font-medium text-gray-500">
              <div className="flex items-center gap-2">📍 {job.location}</div>
              <div className="flex items-center gap-2 font-semibold text-gray-700 text-sm">💵 {job.salaryRange}</div>
            </div>

            {/* Split Salary Layout Blocks */}
            <div className="grid grid-cols-2 gap-4 bg-[#f8f9fa] p-4 rounded-lg mb-4 text-xs border border-gray-100">
              <div>
                <p className="text-gray-400 mb-0.5">Fixed</p>
                <p className="font-bold text-gray-700">{job.fixedSalary}</p>
              </div>
              <div>
                <p className="text-gray-400 mb-0.5">Earning Potential</p>
                <p className="font-bold text-gray-700">{job.earningPotential}</p>
              </div>
            </div>

            {/* Gray Metadata Pill Labels */}
            <div className="flex flex-wrap gap-2 text-xs font-medium text-gray-600">
              <span className="bg-[#f1f3f5] px-2.5 py-1.5 rounded-md">🏢 {job.workMode}</span>
              <span className="bg-[#f1f3f5] px-2.5 py-1.5 rounded-md">🕒 {job.jobType}</span>
              <span className="bg-[#f1f3f5] px-2.5 py-1.5 rounded-md">💼 {job.experience}</span>
              <span className="bg-[#f1f3f5] px-2.5 py-1.5 rounded-md">🗣️ {job.englishLevel}</span>
            </div>
          </div>

          {/* Job Description Block Container */}
          <div className="bg-white rounded-xl border border-gray-200/60 shadow-xs overflow-hidden">
            <div className="p-4 flex justify-between items-center border-b border-gray-100 bg-white">
              <h3 className="text-sm font-bold text-gray-900">Job Description</h3>
              <span className="text-gray-400 text-xs">▼</span>
            </div>
            <div className="p-5 text-xs text-gray-600 leading-relaxed space-y-4 bg-white">
              <p>{job.description}</p>
              <div className="pt-2">
                <h4 className="font-bold text-gray-800 text-xs mb-1">About the Corporate Profile:</h4>
                <p className="text-gray-400 leading-normal">{job.companyDetails}</p>
              </div>
            </div>
          </div>

          {/* Similar Jobs Section Hook */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold text-gray-900 px-1">Similar jobs you can apply for</h3>
            {similarJobs.map(sj => (
              <Link key={sj.id} to={`/job/${sj.id}`} className="block bg-white p-5 rounded-xl border border-gray-200/60 shadow-xs hover:border-[#007a5a] transition-all group">
                <div className="flex justify-between items-center">
                  <div className="space-y-1">
                    <h4 className="font-bold text-gray-900 group-hover:text-[#007a5a] text-sm transition-colors">{sj.title}</h4>
                    <p className="text-xs text-gray-400 font-medium">{sj.companyName}</p>
                    <div className="pt-2 flex gap-4 text-xs text-gray-400 font-medium">
                      <span>📍 {sj.location.split(',')[0]}</span>
                      <span>💵 {sj.salaryRange.split(' ')[0]}</span>
                    </div>
                  </div>
                  <span className="text-[#007a5a] font-bold group-hover:translate-x-1 transition-transform text-xl">›</span>
                </div>
              </Link>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: Sidebar Callout Panels */}
        <div className="space-y-4">
          
          {/* Top Promotional Step Tracker Block */}
          <div className="bg-linear-to-br from-orange-50 to-red-50/40 p-5 rounded-xl border border-orange-100 shadow-xs">
            <h4 className="text-[11px] font-bold text-red-800 mb-4 text-center">Get your dream job in 3 simple steps:</h4>
            <div className="grid grid-cols-4 gap-1 text-[10px] text-center font-medium text-gray-500">
              <div>
                <div className="w-8 h-8 bg-white rounded-full mx-auto flex items-center justify-center border border-orange-100 shadow-xs mb-1">💼</div>
                <p>Apply for job</p>
              </div>
              <div>
                <div className="w-8 h-8 bg-white rounded-full mx-auto flex items-center justify-center border border-orange-100 shadow-xs mb-1">👤</div>
                <p>Create profile</p>
              </div>
              <div>
                <div className="w-8 h-8 bg-white rounded-full mx-auto flex items-center justify-center border border-orange-100 shadow-xs mb-1">📞</div>
                <p>Schedule interview</p>
              </div>
              <div>
                <div className="w-8 h-8 bg-white rounded-full mx-auto flex items-center justify-center border border-orange-100 shadow-xs mb-1">🚀</div>
                <p className="font-bold text-gray-800">Get hired</p>
              </div>
            </div>
          </div>

          {/* Core Login Call-to-Action Panel Box */}
          <div className="bg-linear-to-b from-blue-50/60 to-white p-5 rounded-xl border border-blue-100 shadow-xs space-y-4">
            <h4 className="font-bold text-blue-900 text-sm leading-snug">Login with Apna and experience more!</h4>
            <ul className="space-y-2 text-xs font-medium text-gray-500">
              <li className="flex items-center gap-2">🔹 Personalised job matches</li>
              <li className="flex items-center gap-2">🔹 Direct connect with HRs</li>
              <li className="flex items-center gap-2">🔹 Latest updates on the job</li>
            </ul>
            <button className="w-full bg-[#007a5a] hover:bg-[#006449] text-white font-bold py-2 px-4 rounded-lg text-xs transition-colors cursor-pointer shadow-xs">
              Create profile
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default JobDetailsPage;