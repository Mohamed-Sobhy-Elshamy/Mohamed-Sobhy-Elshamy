"use client";

import { ClassSession, Program } from "@/data/classes";

interface ClassScheduleProps {
  schedule: ClassSession[];
  programs: Program[];
}

export default function ClassSchedule({ schedule, programs }: ClassScheduleProps) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const getProgramName = (id: number) => {
    return programs.find((p) => p.id === id)?.name || "Unknown Class";
  };

  const sortedSchedule = [...schedule].sort((a, b) => {
    const dayDiff = days.indexOf(a.day) - days.indexOf(b.day);
    if (dayDiff !== 0) return dayDiff;
    // Simple time comparison (assuming format HH:MM AM/PM)
    return new Date(`1970/01/01 ${a.time}`).getTime() - new Date(`1970/01/01 ${b.time}`).getTime();
  });

  return (
    <div className="py-12 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Weekly Schedule
          </h2>
          <p className="mt-4 text-xl text-gray-500 dark:text-gray-400">
            Plan your week with our diverse range of classes.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 shadow overflow-hidden sm:rounded-lg">
           {/* Desktop Table */}
           <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Day & Time</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Class</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Instructor</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Studio</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Availability</th>
                  <th scope="col" className="relative px-6 py-3">
                    <span className="sr-only">Action</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                {sortedSchedule.map((session) => {
                  const isFull = session.enrolled >= session.capacity;
                  const isNearlyFull = !isFull && session.enrolled >= session.capacity * 0.8;

                  return (
                    <tr key={session.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{session.day}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{session.time}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-bold text-gray-900 dark:text-white">{getProgramName(session.programId)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500 dark:text-gray-400">{session.instructor}</div>
                      </td>
                       <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500 dark:text-gray-400">{session.studio}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {isFull ? (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                            Full
                          </span>
                        ) : isNearlyFull ? (
                           <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                            {session.capacity - session.enrolled} spots left
                          </span>
                        ) : (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                            Open
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button disabled={isFull} className={`text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 focus:outline-none focus:underline ${isFull ? 'opacity-50 cursor-not-allowed' : ''}`}>
                          Book
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
           </div>

           {/* Mobile List View */}
           <div className="md:hidden">
             <ul className="divide-y divide-gray-200 dark:divide-gray-800">
                {sortedSchedule.map((session) => {
                   const isFull = session.enrolled >= session.capacity;
                   const isNearlyFull = !isFull && session.enrolled >= session.capacity * 0.8;
                   
                   return (
                     <li key={session.id} className="p-4 bg-white dark:bg-gray-900">
                       <div className="flex justify-between items-center mb-2">
                         <span className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">{session.day} • {session.time}</span>
                         {isFull ? (
                            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Full</span>
                         ) : isNearlyFull ? (
                            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">{session.capacity - session.enrolled} left</span>
                         ) : (
                             <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Open</span>
                         )}
                       </div>
                       <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{getProgramName(session.programId)}</h3>
                       <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{session.instructor} • {session.studio}</p>
                       <button 
                         disabled={isFull}
                         className={`w-full py-2 px-4 rounded-lg text-sm font-semibold text-center transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                           isFull 
                           ? 'bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600'
                           : 'bg-blue-600 text-white hover:bg-blue-700'
                         }`}
                       >
                         {isFull ? 'Waitlist' : 'Book Class'}
                       </button>
                     </li>
                   );
                })}
             </ul>
           </div>
        </div>
      </div>
    </div>
  );
}
