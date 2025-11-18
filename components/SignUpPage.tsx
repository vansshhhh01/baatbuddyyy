import React, { useState } from 'react';

interface SignUpPageProps {
  onSignUp: (userData: { username: string; email: string; fullName: string; dob: string; }) => { success: boolean; message?: string };
  onSwitchToLogin: () => void;
}

const SignUpPage: React.FC<SignUpPageProps> = ({ onSignUp, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    dob: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState<string | null>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    const result = onSignUp(formData);
    if (!result.success) {
      setError(result.message || "An unknown error occurred.");
    }
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-light-bg dark:bg-dark-bg p-4 font-sans bg-gradient-to-br from-primary/10 via-light-bg to-accent/10 dark:from-primary/20 dark:via-dark-bg dark:to-accent/20">
      <div className="w-full max-w-md bg-light-panel/80 dark:bg-dark-panel/60 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-light-border/50 dark:border-dark-border/50">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-primary">Create Account</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Join BaatBuddy Today</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="fullName" className="text-sm font-medium text-light-text dark:text-dark-text">Full Name</label>
              <input type="text" id="fullName" value={formData.fullName} onChange={handleChange} placeholder="Alex Johnson" className="mt-1 w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            <div>
              <label htmlFor="username" className="text-sm font-medium text-light-text dark:text-dark-text">Username</label>
              <input type="text" id="username" value={formData.username} onChange={handleChange} placeholder="alexj" className="mt-1 w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            <div>
              <label htmlFor="dob" className="text-sm font-medium text-light-text dark:text-dark-text">Date of Birth</label>
              <input type="date" id="dob" value={formData.dob} onChange={handleChange} className="mt-1 w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-light-text dark:text-dark-text">Email</label>
              <input type="email" id="email" value={formData.email} onChange={handleChange} placeholder="alex.johnson@example.com" className="mt-1 w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            <div>
                <label htmlFor="password" className="text-sm font-medium text-light-text dark:text-dark-text">Password</label>
                <div className="relative mt-1">
                    <input type={passwordVisible ? 'text' : 'password'} id="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary" required />
                    <button type="button" onClick={() => setPasswordVisible(!passwordVisible)} className="absolute inset-y-0 right-0 px-4 text-gray-500"><i className={`fas ${passwordVisible ? 'fa-eye-slash' : 'fa-eye'}`}></i></button>
                </div>
            </div>
             <div>
                <label htmlFor="confirmPassword" className="text-sm font-medium text-light-text dark:text-dark-text">Confirm Password</label>
                <div className="relative mt-1">
                    <input type={confirmPasswordVisible ? 'text' : 'password'} id="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary" required />
                    <button type="button" onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)} className="absolute inset-y-0 right-0 px-4 text-gray-500"><i className={`fas ${confirmPasswordVisible ? 'fa-eye-slash' : 'fa-eye'}`}></i></button>
                </div>
            </div>
          </div>
          
          {error && <p className="mt-4 text-sm text-center text-accent">{error}</p>}

          <div className="mt-8">
            <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-dark-bg">
                Create Account
            </button>
          </div>
        </form>

        <p className="mt-6 text-sm text-center text-gray-500 dark:text-gray-400">
            Already have an account?{' '}
            <button onClick={onSwitchToLogin} className="font-medium text-primary hover:underline">
                Log In
            </button>
        </p>

        <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-light-border dark:border-dark-border"></div></div>
            <div className="relative flex justify-center text-sm"><span className="px-2 bg-light-panel dark:bg-dark-panel text-gray-500 dark:text-gray-400">Or sign up with</span></div>
        </div>

        <div className="grid grid-cols-3 gap-4">
            <button className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><i className="fab fa-google text-xl text-[#DB4437]"></i></button>
            <button className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><i className="fab fa-apple text-xl text-light-text dark:text-dark-text"></i></button>
            <button className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><i className="fab fa-facebook text-xl text-[#4267B2]"></i></button>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
