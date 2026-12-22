'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { User, Lock, ArrowRight, Mail, Phone, CheckCircle, Eye, EyeOff } from 'lucide-react';
import { Brain } from 'lucide-react';

export default function IntroLoginPage() {
  const router = useRouter();
  
  // Modes: 'login', 'signup', 'otp'
  const [authMode, setAuthMode] = useState('login');

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  // Password Visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (authMode === 'login') {
      // Simulate Login Success
      router.push('/dashboard');
    } else if (authMode === 'signup') {
      if (password !== confirmPassword) {
        setError('Passwords do not match!');
        return;
      }
      // Simulate sending OTP
      setAuthMode('otp');
    } else if (authMode === 'otp') {
      // Simulate verifying OTP
      if (otp.length > 3) {
        router.push('/dashboard');
      } else {
        setError('Invalid OTP');
      }
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      
      {/* Main Container */}
      <div className="w-full max-w-[1000px] h-[650px] flex rounded-3xl shadow-2xl overflow-hidden font-sans border border-gray-200 dark:border-gray-800">
        
        {/* Left Side (Image & Blog about Rishi Robotics) */}
        <div className="hidden md:flex w-1/2 relative border-r border-gray-200 dark:border-gray-800">
          <Image
            src="/images/loginpage.jpg"
            alt="Rishi Robotics Background"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-blue-900/60 mix-blend-multiply dark:bg-gray-900/70"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>

          <div className="relative z-10 p-10 flex flex-col items-center justify-center h-full text-center w-full">
            <div className="flex items-center space-x-2 text-white mb-4">
              <Brain className="h-8 w-8 text-blue-400" />
              <h2 className="text-3xl font-bold tracking-tight">Rishi Robotics</h2>
            </div>
            <p className="text-gray-200 text-sm mb-8 leading-relaxed max-w-sm">
              Empowering the creators of tomorrow through hands-on tutorials. Master Python, AI, Machine Learning, and dive into the world of robotics.
            </p>

            <div className="space-y-6 flex flex-col items-center mt-auto w-full">
              <div className="text-gray-300 text-xs flex items-start space-x-2 w-full pt-4">
                <input type="checkbox" className="mt-0.5" />
                <p className="text-left leading-tight">
                  By joining, I agree to the <span className="text-blue-400 font-medium cursor-pointer">terms and conditions</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side (Auth Form) */}
        <div className="w-full md:w-1/2 bg-white dark:bg-gray-900 p-8 flex flex-col justify-center transition-colors duration-300 relative overflow-y-auto">
          
          <div className="max-w-sm mx-auto w-full">
            
            {/* Toggle header (Only show if not in OTP mode) */}
            {authMode !== 'otp' && (
              <div className="flex space-x-4 mb-8 border-b border-gray-200 dark:border-gray-700 pb-2">
                <button 
                  onClick={() => { setAuthMode('login'); setError(''); }}
                  className={`text-lg font-bold pb-2 border-b-2 transition-colors ${authMode === 'login' ? 'text-blue-600 border-blue-600 dark:text-blue-400 dark:border-blue-400' : 'text-gray-400 border-transparent hover:text-gray-600 dark:hover:text-gray-300'}`}
                >
                  Login
                </button>
                <button 
                  onClick={() => { setAuthMode('signup'); setError(''); }}
                  className={`text-lg font-bold pb-2 border-b-2 transition-colors ${authMode === 'signup' ? 'text-blue-600 border-blue-600 dark:text-blue-400 dark:border-blue-400' : 'text-gray-400 border-transparent hover:text-gray-600 dark:hover:text-gray-300'}`}
                >
                  Sign Up
                </button>
              </div>
            )}

            {authMode === 'otp' && (
              <div className="mb-8">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
                  Verify Email
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  We sent a code to <span className="font-semibold text-gray-700 dark:text-gray-300">{email || 'your email'}</span>
                </p>
              </div>
            )}

            {authMode === 'login' && (
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-1">Welcome Back</h2>
                <p className="text-gray-500 dark:text-gray-400 text-xs">Please enter your details to login.</p>
              </div>
            )}

            {authMode === 'signup' && (
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-1">Create Account</h2>
                <p className="text-gray-500 dark:text-gray-400 text-xs">Fill in your basic info to get started.</p>
              </div>
            )}

            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 border border-red-200 rounded-lg text-sm text-center font-medium dark:bg-red-900/20 dark:border-red-800/50 dark:text-red-400">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Form Fields: Login */}
              {authMode === 'login' && (
                <>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail size={18} className="text-gray-400 dark:text-gray-500" />
                    </div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl py-3 pl-12 pr-4 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
                      required
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock size={18} className="text-gray-400 dark:text-gray-500" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl py-3 pl-12 pr-12 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </>
              )}

              {/* Form Fields: Signup */}
              {authMode === 'signup' && (
                <>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail size={18} className="text-gray-400 dark:text-gray-500" />
                    </div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl py-3 pl-12 pr-4 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
                      required
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone size={18} className="text-gray-400 dark:text-gray-500" />
                    </div>
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl py-3 pl-12 pr-4 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
                      required
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock size={18} className="text-gray-400 dark:text-gray-500" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl py-3 pl-12 pr-12 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <CheckCircle size={18} className="text-gray-400 dark:text-gray-500" />
                    </div>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl py-3 pl-12 pr-12 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </>
              )}

              {/* Form Fields: OTP */}
              {authMode === 'otp' && (
                <div className="relative flex justify-center mb-6">
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full text-center tracking-[0.5em] text-2xl bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl py-4 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
                    required
                  />
                </div>
              )}

              <div className="pt-4 flex flex-col justify-between items-center space-y-4">
                {authMode === 'login' && (
                  <div className="w-full text-right mb-2">
                    <a href="#" className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 transition">
                      Forgot Password?
                    </a>
                  </div>
                )}
                
                <button
                  type="submit"
                  className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold tracking-wide rounded-xl py-3.5 shadow-lg hover:-translate-y-0.5 transition-all flex justify-center items-center"
                >
                  {authMode === 'login' ? 'LOGIN' : authMode === 'signup' ? 'SEND OTP' : 'VERIFY & LOGIN'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
                
                {authMode === 'otp' && (
                  <button 
                    type="button" 
                    onClick={() => setAuthMode('signup')}
                    className="text-xs font-medium text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 mt-4"
                  >
                    ← Back to Sign Up
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
