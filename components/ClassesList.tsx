"use client";

import { useState } from "react";
import { Program } from "@/data/classes";

interface ClassesListProps {
  programs: Program[];
}

export default function ClassesList({ programs }: ClassesListProps) {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(programs.map((p) => p.type)))];

  const filteredPrograms =
    filter === "All"
      ? programs
      : programs.filter((p) => p.type === filter);

  return (
    <div className="py-12 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Our Classes & Programs
          </h2>
          <p className="mt-4 text-xl text-gray-500 dark:text-gray-400">
            Find the perfect class to meet your fitness goals.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                filter === category
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
              aria-pressed={filter === category}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full border border-gray-100 dark:border-gray-700"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {program.type}
                  </span>
                  <span className={`text-xs font-semibold uppercase tracking-wider ${
                    program.difficulty === 'Advanced' ? 'text-red-500' :
                    program.difficulty === 'Intermediate' ? 'text-yellow-500' :
                    'text-green-500'
                  }`}>
                    {program.difficulty}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {program.name}
                </h3>
                <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-4">
                   <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                   {program.duration}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {program.description}
                </p>
                <div className="space-y-2">
                   <p className="text-sm font-semibold text-gray-900 dark:text-white">Highlights:</p>
                   <ul className="list-disc list-inside text-sm text-gray-500 dark:text-gray-400 space-y-1">
                     {program.highlights.map((highlight, index) => (
                       <li key={index}>{highlight}</li>
                     ))}
                   </ul>
                </div>
              </div>
              <div className="p-6 bg-gray-100 dark:bg-gray-750 border-t border-gray-200 dark:border-gray-700">
                 <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                   Join Class
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
