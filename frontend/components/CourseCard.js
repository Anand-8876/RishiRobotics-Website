'use client';

import Link from 'next/link';
import { ArrowRight, Code2, Cpu, Brain, Network, Terminal } from 'lucide-react';

const iconMap = {
  Code2,
  Cpu,
  Brain,
  Network,
  Terminal,
};

export default function CourseCard({ course }) {
  const Icon = iconMap[course.icon] || Code2;

  return (
    <Link href={`/courses/${course.slug}`}>
      <div className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 hover:shadow-xl dark:hover:shadow-blue-900/10 transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full flex flex-col">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
          style={{ backgroundColor: `${course.color || '#3b82f6'}15` }}
        >
          <Icon className="h-7 w-7" style={{ color: course.color || '#3b82f6' }} />
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {course.title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors">
            {course.difficulty_level || 'Beginner'}
          </span>
          <ArrowRight className="h-5 w-5 text-gray-400 dark:text-gray-500 group-hover:text-gray-900 dark:group-hover:text-white group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </Link>
  );
}
