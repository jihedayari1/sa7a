import React from 'react';
import EmployerNavBar from '../components/NavBar';
import EmployerSideBar from '../components/SideBar';

export default function EmployerJobs() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
      <div className="flex">
        <EmployerSideBar />
        <div className="flex-1">
          <EmployerNavBar />
          <div className="max-w-6xl mx-auto p-2 sm:p-4 flex flex-col gap-4 sm:gap-6">
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-cyan-200">Jobs</h1>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                <button className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-sm hover:from-cyan-500 hover:to-blue-500">
                  Post Job
                </button>
              </div>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border border-cyan-400/20 text-sm sm:text-base">
                No jobs yet. Click "Post Job" to create one.
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
