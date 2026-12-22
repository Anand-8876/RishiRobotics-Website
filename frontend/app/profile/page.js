import { User, Book, Star, Clock, Trophy, Target, Award, Shield, CheckCircle } from 'lucide-react';

export default function ProfilePage() {
  const userStats = {
    totalHours: 42,
    coursesCompleted: 3,
    activeStreak: 5,
    rank: 'Gold Learner'
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header Card */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-sm border border-gray-200 dark:border-gray-800 mb-8 flex flex-col md:flex-row items-center gap-8 transition-colors">
          <div className="w-32 h-32 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-lg shrink-0">
            <User className="w-16 h-16 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="text-center md:text-left flex-1">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 transition-colors">John Doe</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-4 transition-colors">Software Engineer • Learning AI & Robotics</p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
               <span className="px-4 py-1.5 rounded-full text-sm font-semibold bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                 Python Expert
               </span>
               <span className="px-4 py-1.5 rounded-full text-sm font-semibold bg-purple-50 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                 Robotics Beginner
               </span>
            </div>
          </div>
          <div className="w-full md:w-auto flex justify-center mt-4 md:mt-0">
             <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-1 rounded-2xl shadow-lg">
                <div className="bg-white dark:bg-gray-900 px-8 py-4 rounded-xl flex flex-col items-center">
                    <Trophy className="text-yellow-500 w-8 h-8 mb-1" />
                    <span className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">{userStats.rank}</span>
                </div>
             </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800 flex items-center gap-4 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Clock className="w-6 h-6" />
                </div>
                <div>
                   <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Learning Hours</p>
                   <p className="text-2xl font-bold text-gray-900 dark:text-white">{userStats.totalHours}h</p>
                </div>
            </div>
            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800 flex items-center gap-4 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                    <Book className="w-6 h-6" />
                </div>
                <div>
                   <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Courses Completed</p>
                   <p className="text-2xl font-bold text-gray-900 dark:text-white">{userStats.coursesCompleted}</p>
                </div>
            </div>
            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800 flex items-center gap-4 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                    <Star className="w-6 h-6" />
                </div>
                <div>
                   <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Day Streak</p>
                   <p className="text-2xl font-bold text-gray-900 dark:text-white">{userStats.activeStreak} Days</p>
                </div>
            </div>
        </div>

        {/* Content sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Active Courses Progress */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 transition-colors">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-6">
                    <Target className="w-5 h-5 text-blue-500" />
                    Current Progress
                </h3>
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between text-sm mb-2">
                           <span className="font-semibold text-gray-900 dark:text-white">Applied AI</span>
                           <span className="text-blue-600 dark:text-blue-400 font-bold">75%</span>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2.5 overflow-hidden">
                            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-sm mb-2">
                           <span className="font-semibold text-gray-900 dark:text-white">Python Masterclass</span>
                           <span className="text-blue-600 dark:text-blue-400 font-bold">100%</span>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2.5 overflow-hidden">
                            <div className="bg-green-500 h-2.5 rounded-full" style={{ width: '100%' }}></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-sm mb-2">
                           <span className="font-semibold text-gray-900 dark:text-white">Intro to Robotics</span>
                           <span className="text-blue-600 dark:text-blue-400 font-bold">30%</span>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2.5 overflow-hidden">
                            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '30%' }}></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Achievements Timeline */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 transition-colors">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-6">
                    <Award className="w-5 h-5 text-purple-500" />
                    Recent Activity
                </h3>
                
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 dark:before:via-gray-800 before:to-transparent">
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                     <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-gray-900 bg-green-100 dark:bg-green-900/50 text-green-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors">
                         <CheckCircle className="w-4 h-4" />
                     </div>
                     <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 shadow-sm transition-colors">
                         <div className="flex items-center justify-between space-x-2 mb-1">
                             <div className="font-bold text-gray-900 dark:text-white text-sm">Completed Module</div>
                             <time className="font-mono text-xs text-gray-500">2 days ago</time>
                         </div>
                         <div className="text-gray-600 dark:text-gray-400 text-xs">Finished "Neural Networks" in Applied AI.</div>
                     </div>
                  </div>

                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                     <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-gray-900 bg-blue-100 dark:bg-blue-900/50 text-blue-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors">
                         <Shield className="w-4 h-4" />
                     </div>
                     <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 shadow-sm transition-colors">
                         <div className="flex items-center justify-between space-x-2 mb-1">
                             <div className="font-bold text-gray-900 dark:text-white text-sm">Earned Badge</div>
                             <time className="font-mono text-xs text-gray-500">5 days ago</time>
                         </div>
                         <div className="text-gray-600 dark:text-gray-400 text-xs">Achieved the "Python Pioneer" badge.</div>
                     </div>
                  </div>
                </div>

            </div>
        </div>

      </div>
    </div>
  );
}
