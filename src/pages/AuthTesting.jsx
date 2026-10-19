import React, { useState, useEffect, useRef } from 'react';
import PageHeader from '../components/PageHeader';
import { 
  Lock, 
  Key, 
  ShieldCheck, 
  ShieldAlert, 
  UserCheck, 
  LogOut, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Eye,
  EyeOff
} from 'lucide-react';

export default function AuthTesting({ onAddToast }) {
  // Auth State
  const [step, setStep] = useState('login'); // 'login' | '2fa' | 'authenticated'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Lockout State
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutRemaining, setLockoutRemaining] = useState(0);

  // 2FA OTP State
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const otpRefs = useRef([]);
  const EXPECTED_OTP = '742918';

  // Authenticated User State
  const [currentUser, setCurrentUser] = useState(null);

  // Countdown timer for lockout
  useEffect(() => {
    if (lockoutRemaining <= 0) return;
    const timer = setInterval(() => {
      setLockoutRemaining(s => s - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [lockoutRemaining]);

  // Autofill helpers
  const autofillCredentials = (role) => {
    if (role === 'admin') {
      setEmail('admin@testarena.qa');
      setPassword('AdminPass2026!');
      setErrorMsg('');
    } else if (role === 'user') {
      setEmail('tester@qa.org');
      setPassword('ValidUserPass123!');
      setErrorMsg('');
    } else if (role === 'locked') {
      setEmail('locked.account@security.com');
      setPassword('WrongPassword!');
    }
  };

  // Handle Login Submission
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (lockoutRemaining > 0) return;

    if (email === 'admin@testarena.qa' && password === 'AdminPass2026!') {
      setErrorMsg('');
      setStep('2fa');
      if (onAddToast) onAddToast('Credentials accepted. Complete 2FA OTP challenge.', 'info');
    } else if (email === 'tester@qa.org' && password === 'ValidUserPass123!') {
      setErrorMsg('');
      setStep('2fa');
      if (onAddToast) onAddToast('Credentials accepted. Complete 2FA OTP challenge.', 'info');
    } else {
      const nextFailures = failedAttempts + 1;
      setFailedAttempts(nextFailures);
      if (nextFailures >= 3) {
        setLockoutRemaining(30);
        setErrorMsg('Account locked for 30s due to 3 consecutive failed login attempts.');
        if (onAddToast) onAddToast('Account locked! Security threshold breached.', 'error');
      } else {
        setErrorMsg(`Invalid credentials. Attempt ${nextFailures} of 3 before temporary lockout.`);
      }
    }
  };

  // Handle OTP Inputs
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1);
    setOtpDigits(newDigits);

    // Auto-advance to next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const entered = otpDigits.join('');
    if (entered === EXPECTED_OTP) {
      const user = {
        name: email.includes('admin') ? 'Super Administrator' : 'Lead QA Engineer',
        email,
        role: email.includes('admin') ? 'Admin' : 'Tester',
        sessionToken: 'eyJh...' + Math.random().toString(36).substring(2, 15) + '...jwt',
        authenticatedAt: new Date().toLocaleTimeString()
      };
      setCurrentUser(user);
      setStep('authenticated');
      if (rememberMe) {
        localStorage.setItem('qa_test_token', user.sessionToken);
      }
      if (onAddToast) onAddToast('Authentication and 2FA verified successfully!', 'success');
    } else {
      setErrorMsg('Incorrect OTP code. Try again using the code displayed in test hint.');
    }
  };

  const handleLogout = () => {
    setStep('login');
    setCurrentUser(null);
    setOtpDigits(['', '', '', '', '', '']);
    setPassword('');
    setErrorMsg('');
    localStorage.removeItem('qa_test_token');
    if (onAddToast) onAddToast('Logged out successfully', 'info');
  };

  return (
    <div id="auth-page" className="animate-fadeIn">
      <PageHeader
        pageId="auth"
        title="Authentication, Lockouts & 2FA Flow"
        subtitle="Practice testing role-based authentication credentials, account lockouts on repeated failures, auto-advancing 2FA OTP codes, and persistent session tokens."
        badge="Auth & Security Lab"
        locatorCount="15+"
        testScenarios={[
          'Test quick autofill buttons for Admin and Standard User accounts',
          'Trigger 3 failed attempts to assert temporary account lockout (#lockout-banner)',
          'Automate single-digit auto-advancing OTP inputs (#otp-digit-0 to #otp-digit-5)',
          'Assert session token and user profile display after successful login'
        ]}
      />

      <div className="max-w-xl mx-auto">
        {/* Step 1: Login Screen */}
        {step === 'login' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-blue-500/20">
                <Lock className="w-6 h-6" />
              </div>
              <h2 id="auth-screen-title" className="text-xl font-bold text-white">Sign In to QA Portal</h2>
              <p className="text-xs text-slate-400">Enter mock credentials or select a preset below</p>
            </div>

            {/* Quick Autofill Presets */}
            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-2">
              <div className="text-[11px] font-semibold text-slate-400">Quick Autofill Presets:</div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  id="autofill-admin-btn"
                  data-testid="autofill-admin"
                  onClick={() => autofillCredentials('admin')}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 transition text-center"
                >
                  Admin Role
                </button>
                <button
                  type="button"
                  id="autofill-user-btn"
                  data-testid="autofill-user"
                  onClick={() => autofillCredentials('user')}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 transition text-center"
                >
                  Standard User
                </button>
                <button
                  type="button"
                  id="autofill-locked-btn"
                  data-testid="autofill-invalid"
                  onClick={() => autofillCredentials('locked')}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-rose-300 border border-slate-700 transition text-center"
                >
                  Trigger Lockout
                </button>
              </div>
            </div>

            {/* Lockout Warning Banner */}
            {lockoutRemaining > 0 && (
              <div 
                id="lockout-banner"
                data-testid="lockout-banner"
                className="p-3.5 rounded-xl bg-rose-950/70 border border-rose-500/50 text-rose-300 text-xs flex items-center gap-3 animate-pulse"
              >
                <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
                <div>
                  <div className="font-bold">Security Lockout Active</div>
                  <div>Account locked for <span id="lockout-countdown" className="font-mono font-bold text-white">{lockoutRemaining}s</span> due to failed attempts.</div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {errorMsg && lockoutRemaining === 0 && (
              <div id="login-error-alert" className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Email Address</label>
                <input
                  id="login-email-input"
                  data-testid="login-email"
                  type="email"
                  placeholder="admin@testarena.qa"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={lockoutRemaining > 0}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Password</label>
                <div className="relative">
                  <input
                    id="login-password-input"
                    data-testid="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={lockoutRemaining > 0}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 pr-10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    id="remember-me-checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="accent-blue-500 rounded"
                  />
                  <span>Remember session token</span>
                </label>
                <span className="text-blue-400 hover:underline cursor-pointer">Forgot password?</span>
              </div>

              <button
                type="submit"
                id="login-submit-btn"
                data-testid="login-submit"
                disabled={lockoutRemaining > 0 || !email || !password}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-xs shadow-lg shadow-blue-500/20 transition"
              >
                Sign In & Continue →
              </button>
            </form>
          </div>
        )}

        {/* Step 2: 2FA Verification Screen */}
        {step === '2fa' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 animate-fadeIn">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mx-auto mb-3 border border-indigo-500/30">
                <Key className="w-6 h-6" />
              </div>
              <h2 id="two-factor-title" className="text-xl font-bold text-white">Two-Factor Authentication</h2>
              <p className="text-xs text-slate-400">Enter the 6-digit verification code sent to your device</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-blue-500/30 text-center text-xs text-blue-300">
              <span>Test Hint: Use verification code </span>
              <strong id="test-otp-hint" className="font-mono text-white tracking-widest text-sm bg-blue-900/40 px-2 py-0.5 rounded ml-1">
                {EXPECTED_OTP}
              </strong>
            </div>

            {errorMsg && (
              <p id="otp-error-msg" className="text-xs text-rose-400 text-center">{errorMsg}</p>
            )}

            <form onSubmit={handleVerifyOtp} className="space-y-6">
              {/* 6 Auto-Advancing Digit Boxes */}
              <div id="otp-inputs-container" className="flex items-center justify-center gap-2 sm:gap-3">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={el => otpRefs.current[idx] = el}
                    id={`otp-digit-${idx}`}
                    data-testid={`otp-digit-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className="w-10 sm:w-12 h-12 text-center text-lg font-bold font-mono bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-white focus:outline-none transition"
                  />
                ))}
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  id="cancel-otp-btn"
                  onClick={() => setStep('login')}
                  className="px-4 py-2.5 rounded-xl text-xs bg-slate-800 text-slate-300 hover:bg-slate-700 transition"
                >
                  ← Back to Login
                </button>
                <button
                  type="submit"
                  id="verify-otp-btn"
                  data-testid="verify-otp-submit"
                  disabled={otpDigits.some(d => !d)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white shadow-lg transition"
                >
                  Verify & Enter Portal
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Step 3: Authenticated Dashboard */}
        {step === 'authenticated' && currentUser && (
          <div id="authenticated-portal-view" className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 id="auth-user-name" className="text-base font-bold text-white">{currentUser.name}</h3>
                  <p id="auth-user-email" className="text-xs text-slate-400">{currentUser.email}</p>
                </div>
              </div>
              <span id="auth-role-badge" className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30">
                {currentUser.role}
              </span>
            </div>

            {/* Token details */}
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-500 block mb-1 font-semibold">Active Session Token (JWT Mock):</span>
                <code id="session-token-display" className="text-emerald-400 font-mono text-[11px] break-all">
                  {currentUser.sessionToken}
                </code>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Authenticated At:</span>
                <span className="font-mono text-slate-200">{currentUser.authenticatedAt}</span>
              </div>
            </div>

            <button
              id="logout-btn"
              data-testid="logout-btn"
              onClick={handleLogout}
              className="w-full py-2.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 text-xs font-semibold flex items-center justify-center gap-2 transition"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out & Terminate Session</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
