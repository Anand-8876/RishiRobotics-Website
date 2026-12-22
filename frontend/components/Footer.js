'use client';

import Link from 'next/link';
import { Brain, Code2, Github, Twitter, Linkedin } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();

  // Hide footer on the intro/login root page
  if (pathname === '/') {
    return null;
  }

  const footerLinks = {
    courses: [
      { name: 'Python Basics', href: '/courses/python' },
      { name: 'Machine Learning', href: '/courses/machine-learning' },
      { name: 'Deep Learning', href: '/courses/deep-learning' },
      { name: 'Robotics', href: '/courses/robotics' },
    ],
    resources: [
      { name: 'All Courses', href: '/dashboard#courses' },
      { name: 'Getting Started', href: '/dashboard' },
      { name: 'Documentation', href: '/dashboard' },
    ],
  };

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4 group">
              <div className="relative">
                <Brain className="h-8 w-8 text-gray-900 dark:text-white transition-transform group-hover:scale-110" />
                <Code2 className="h-4 w-4 text-gray-600 dark:text-gray-400 absolute -bottom-1 -right-1" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white transition-colors">Rishi Robotics</span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-md leading-relaxed transition-colors">
              Empowering learners worldwide with comprehensive tutorials in Python,
              AI, Machine Learning, Deep Learning, and Robotics.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700 transition-all shadow-sm"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700 transition-all shadow-sm"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700 transition-all shadow-sm"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-300 mb-4 uppercase tracking-wider transition-colors">
              Courses
            </h3>
            <ul className="space-y-3">
              {footerLinks.courses.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-300 mb-4 uppercase tracking-wider transition-colors">
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 dark:border-gray-800 transition-colors">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400 transition-colors">
            © {currentYear} Rishi Robotics. Built with passion for learners worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
