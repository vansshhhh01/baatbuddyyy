import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: () => void;
  onSwitchToSignUp: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onSwitchToSignUp }) => {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-light-bg dark:bg-dark-bg p-4 font-sans bg-gradient-to-br from-primary/10 via-light-bg to-accent/10 dark:from-primary/20 dark:via-dark-bg dark:to-accent/20">
      <div className="w-full max-w-md bg-light-panel/80 dark:bg-dark-panel/60 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-light-border/50 dark:border-dark-border/50">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-primary">BaatBuddy</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Chat Safe. Chat Smart.</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <div className="space-y-6">
            <div>
              <label htmlFor="login-credential" className="text-sm font-medium text-light-text dark:text-dark-text">Email or Username</label>
              <input 
                type="text" 
                id="login-credential"
                defaultValue="demo_user"
                placeholder="Enter your email or username"
                className="mt-1 w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary"
                required 
              />
            </div>
            <div>
                <label htmlFor="password" className="text-sm font-medium text-light-text dark:text-dark-text">Password</label>
                <div className="relative mt-1">
                    <input 
                        type={passwordVisible ? 'text' : 'password'}
                        id="password"
                        defaultValue="password"
                        className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary"
                        required 
                    />
                    <button type="button" onClick={() => setPasswordVisible(!passwordVisible)} className="absolute inset-y-0 right-0 px-4 text-gray-500">
                        <i className={`fas ${passwordVisible ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-6 text-sm">
            <div className="flex items-center">
                <input type="checkbox" id="remember" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" />
                <label htmlFor="remember" className="ml-2 text-gray-600 dark:text-gray-400">Remember Me</label>
            </div>
            <a href="#" className="font-medium text-primary hover:underline">Forgot Password?</a>
          </div>

          <div className="mt-8">
            <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-dark-bg">
                Login
            </button>
          </div>
        </form>

         <p className="mt-6 text-sm text-center text-gray-500 dark:text-gray-400">
            Don't have an account?{' '}
            <button onClick={onSwitchToSignUp} className="font-medium text-primary hover:underline">
                Sign Up
            </button>
        </p>

        <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-light-border dark:border-dark-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-light-panel dark:bg-dark-panel text-gray-500 dark:text-gray-400">Or continue with</span>
            </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
            <button className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><i className="fab fa-google text-xl text-[#DB4437]"></i></button>
            <button className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><i className="fab fa-apple text-xl text-light-text dark:text-dark-text"></i></button>
            <button className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><i className="fab fa-facebook text-xl text-[#4267B2]"></i></button>
        </div>

        <p className="mt-8 text-xs text-center text-gray-500 dark:text-gray-400">
            By continuing, you agree to our <a href="#" className="underline hover:text-primary">Terms</a> & <a href="#" className="underline hover:text-primary">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
