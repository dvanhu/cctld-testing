import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { 
  Check, 
  X, 
  AlertCircle, 
  CheckCircle2, 
  Loader2, 
  RefreshCw, 
  Send,
  Code2,
  Building,
  User,
  ShieldAlert
} from 'lucide-react';

export default function FormTesting({ onAddToast }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    accountType: 'personal',
    companyName: '',
    taxId: '',
    budget: 5000,
    experience: 'mid',
    skills: ['automation'],
    agreeTerms: false,
    simulateDelay: true
  });

  const [usernameStatus, setUsernameStatus] = useState('idle'); // idle | checking | valid | invalid
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [errors, setErrors] = useState({});

  // Simulated Async Username Verification
  useEffect(() => {
    if (!formData.username) {
      setUsernameStatus('idle');
      return;
    }
    setUsernameStatus('checking');
    const timer = setTimeout(() => {
      if (['admin', 'root', 'tester', 'test'].includes(formData.username.toLowerCase())) {
        setUsernameStatus('invalid');
      } else if (formData.username.length >= 3) {
        setUsernameStatus('valid');
      } else {
        setUsernameStatus('idle');
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [formData.username]);

  // Password Strength Checker
  const checkPasswordStrength = (pwd) => {
    return {
      length: pwd.length >= 8,
      upper: /[A-Z]/.test(pwd),
      number: /[0-9]/.test(pwd),
      symbol: /[^A-Za-z0-9]/.test(pwd),
    };
  };
  const pwdCriteria = checkPasswordStrength(formData.password);
  const pwdScore = Object.values(pwdCriteria).filter(Boolean).length;

  const handleSkillToggle = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleReset = () => {
    setFormData({
      username: '',
      email: '',
      password: '',
      accountType: 'personal',
      companyName: '',
      taxId: '',
      budget: 5000,
      experience: 'mid',
      skills: ['automation'],
      agreeTerms: false,
      simulateDelay: true
    });
    setErrors({});
    setSubmittedData(null);
    setUsernameStatus('idle');
    if (onAddToast) onAddToast('Form fields reset successfully', 'info');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.username || usernameStatus === 'invalid') {
      newErrors.username = 'Valid username is required';
    }
    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Valid email address is required';
    }
    if (pwdScore < 3) {
      newErrors.password = 'Password must meet at least 3 strength criteria';
    }
    if (formData.accountType === 'business') {
      if (!formData.companyName) newErrors.companyName = 'Company name is required for business accounts';
      if (!formData.taxId) newErrors.taxId = 'Tax ID is required';
    }
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitting(true);
      const delay = formData.simulateDelay ? 1400 : 200;
      setTimeout(() => {
        setSubmitting(false);
        const submissionResult = {
          ...formData,
          transactionId: 'TXN-' + Math.floor(100000 + Math.random() * 900000),
          submittedAt: new Date().toLocaleTimeString()
        };
        setSubmittedData(submissionResult);
        if (onAddToast) onAddToast(`Registration successful! ID: ${submissionResult.transactionId}`, 'success');
      }, delay);
    } else {
      if (onAddToast) onAddToast('Please correct form validation errors', 'error');
    }
  };

  return (
    <div id="forms-page" className="animate-fadeIn">
      <PageHeader
        pageId="forms"
        title="Form Validations & Logic Sandbox"
        subtitle="Practice testing async validation checks, regex validation, conditional dependent fields, range sliders, and submission payloads."
        badge="Form Validation Lab"
        locatorCount="14+"
        testScenarios={[
          'Verify async username lookup shows loading and validation states',
          'Ensure selecting Business Account dynamically reveals Tax ID & Company fields',
          'Test password strength indicators and submit button disable states',
          'Verify error state locators appear on invalid submissions'
        ]}
      />

      {/* Success Alert Banner */}
      {submittedData && (
        <div 
          id="form-submission-alert" 
          data-testid="submission-success-banner"
          className="mb-6 p-4 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 flex items-start gap-3 shadow-lg"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-sm text-emerald-300">Form Successfully Submitted!</h4>
            <p className="text-xs text-emerald-200/90 mt-0.5">
              Generated Transaction ID: <strong id="submission-transaction-id" className="font-mono text-emerald-100">{submittedData.transactionId}</strong>
            </p>
            <p className="text-xs text-emerald-300/70 mt-1">
              Submitted at: {submittedData.submittedAt} • Account Type: {submittedData.accountType}
            </p>
          </div>
          <button 
            id="dismiss-submission-banner-btn"
            onClick={() => setSubmittedData(null)}
            className="text-emerald-400 hover:text-emerald-200 text-xs px-2 py-1 rounded bg-emerald-900/40"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Form Container */}
        <div className="lg:col-span-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
          <form id="qa-test-form" onSubmit={handleSubmit} noValidate className="space-y-6">
            
            {/* Username with Async Validation */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="username-input" className="text-xs font-semibold text-slate-300">
                  Username <span className="text-rose-400">*</span>
                </label>
                <span className="text-[11px] text-slate-500 font-mono">id="username-input"</span>
              </div>
              <div className="relative">
                <input
                  id="username-input"
                  data-testid="username-input"
                  type="text"
                  placeholder="e.g. test_engineer (try 'admin' to test taken state)"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className={`w-full bg-slate-950 border text-sm text-slate-100 rounded-xl px-4 py-2.5 pr-10 focus:outline-none transition ${
                    errors.username 
                      ? 'border-rose-500 focus:border-rose-500' 
                      : usernameStatus === 'valid'
                      ? 'border-emerald-500/80 focus:border-emerald-500'
                      : 'border-slate-800 focus:border-blue-500'
                  }`}
                />
                <div className="absolute right-3 top-3">
                  {usernameStatus === 'checking' && (
                    <Loader2 id="username-loading-spinner" className="w-4 h-4 text-blue-400 animate-spin" />
                  )}
                  {usernameStatus === 'valid' && (
                    <Check className="w-4 h-4 text-emerald-400" />
                  )}
                  {usernameStatus === 'invalid' && (
                    <X className="w-4 h-4 text-rose-400" />
                  )}
                </div>
              </div>

              {/* Status Message */}
              <div id="username-status" data-testid="username-status" className="mt-1 text-xs">
                {usernameStatus === 'checking' && (
                  <span className="text-blue-400">Verifying username availability in database...</span>
                )}
                {usernameStatus === 'valid' && (
                  <span className="text-emerald-400 font-medium">✓ Username is available for registration!</span>
                )}
                {usernameStatus === 'invalid' && (
                  <span className="text-rose-400 font-medium">✗ Username is reserved or already taken.</span>
                )}
                {errors.username && usernameStatus === 'idle' && (
                  <span className="text-rose-400 font-medium">{errors.username}</span>
                )}
              </div>
            </div>

            {/* Email Address */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="email-input" className="text-xs font-semibold text-slate-300">
                  Email Address <span className="text-rose-400">*</span>
                </label>
                <span className="text-[11px] text-slate-500 font-mono">id="email-input"</span>
              </div>
              <input
                id="email-input"
                data-testid="email-input"
                type="email"
                placeholder="qa.tester@domain.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full bg-slate-950 border text-sm text-slate-100 rounded-xl px-4 py-2.5 focus:outline-none transition ${
                  errors.email ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-blue-500'
                }`}
              />
              {errors.email && (
                <p id="email-error-msg" className="mt-1 text-xs text-rose-400">{errors.email}</p>
              )}
            </div>

            {/* Password with Strength Indicators */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password-input" className="text-xs font-semibold text-slate-300">
                  Password <span className="text-rose-400">*</span>
                </label>
                <span className="text-[11px] text-slate-500 font-mono">id="password-input"</span>
              </div>
              <input
                id="password-input"
                data-testid="password-input"
                type="password"
                placeholder="Enter a strong password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 text-sm text-slate-100 rounded-xl px-4 py-2.5 focus:outline-none focus:border-blue-500 transition"
              />

              {/* Password criteria pills */}
              <div id="password-strength-container" className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div id="pwd-rule-length" className={`flex items-center gap-1.5 p-1.5 rounded-lg border ${pwdCriteria.length ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
                  <span className="font-bold">{pwdCriteria.length ? '✓' : '○'}</span> 8+ Chars
                </div>
                <div id="pwd-rule-upper" className={`flex items-center gap-1.5 p-1.5 rounded-lg border ${pwdCriteria.upper ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
                  <span className="font-bold">{pwdCriteria.upper ? '✓' : '○'}</span> Uppercase
                </div>
                <div id="pwd-rule-number" className={`flex items-center gap-1.5 p-1.5 rounded-lg border ${pwdCriteria.number ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
                  <span className="font-bold">{pwdCriteria.number ? '✓' : '○'}</span> Number
                </div>
                <div id="pwd-rule-symbol" className={`flex items-center gap-1.5 p-1.5 rounded-lg border ${pwdCriteria.symbol ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
                  <span className="font-bold">{pwdCriteria.symbol ? '✓' : '○'}</span> Symbol
                </div>
              </div>
              {errors.password && (
                <p id="password-error-msg" className="mt-1 text-xs text-rose-400">{errors.password}</p>
              )}
            </div>

            {/* Account Type Toggle (Conditional Fields Trigger) */}
            <div className="pt-2 border-t border-slate-800">
              <label className="text-xs font-semibold text-slate-300 block mb-2">
                Account Type (Tests Conditional DOM Rendering)
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label 
                  id="account-type-personal-label"
                  className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                    formData.accountType === 'personal'
                      ? 'bg-blue-600/10 border-blue-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="accountType"
                    id="account-type-personal"
                    data-testid="account-type-personal"
                    value="personal"
                    checked={formData.accountType === 'personal'}
                    onChange={() => setFormData({ ...formData, accountType: 'personal' })}
                    className="accent-blue-500"
                  />
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-blue-400" />
                    <div>
                      <div className="text-xs font-bold text-slate-200">Personal</div>
                      <div className="text-[11px] text-slate-400">Individual tester account</div>
                    </div>
                  </div>
                </label>

                <label 
                  id="account-type-business-label"
                  className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                    formData.accountType === 'business'
                      ? 'bg-blue-600/10 border-blue-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="accountType"
                    id="account-type-business"
                    data-testid="account-type-business"
                    value="business"
                    checked={formData.accountType === 'business'}
                    onChange={() => setFormData({ ...formData, accountType: 'business' })}
                    className="accent-blue-500"
                  />
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-indigo-400" />
                    <div>
                      <div className="text-xs font-bold text-slate-200">Business</div>
                      <div className="text-[11px] text-slate-400">Enterprise QA team</div>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Conditionally Rendered Business Fields */}
            {formData.accountType === 'business' && (
              <div 
                id="conditional-business-section" 
                data-testid="business-fields-container"
                className="p-4 rounded-xl bg-slate-950 border border-indigo-500/30 space-y-4 animate-fadeIn"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 mb-1">
                  <Building className="w-4 h-4" />
                  <span>Company Details (Conditionally Revealed)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company-name-input" className="text-xs font-semibold text-slate-300 block mb-1">
                      Company Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="company-name-input"
                      data-testid="company-name-input"
                      type="text"
                      placeholder="Acme Quality Corp"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 text-sm text-slate-100 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
                    />
                    {errors.companyName && (
                      <p id="company-name-error" className="mt-1 text-xs text-rose-400">{errors.companyName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="tax-id-input" className="text-xs font-semibold text-slate-300 block mb-1">
                      Tax Registration ID <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="tax-id-input"
                      data-testid="tax-id-input"
                      type="text"
                      placeholder="TAX-XXXXXX"
                      value={formData.taxId}
                      onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 text-sm text-slate-100 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
                    />
                    {errors.taxId && (
                      <p id="tax-id-error" className="mt-1 text-xs text-rose-400">{errors.taxId}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Range Slider */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="budget-range-input" className="text-xs font-semibold text-slate-300">
                  Monthly QA Budget: <span id="budget-value-display" className="text-blue-400 font-mono font-bold">${formData.budget.toLocaleString()}</span>
                </label>
                <span className="text-[11px] text-slate-500 font-mono">id="budget-range-input"</span>
              </div>
              <input
                type="range"
                id="budget-range-input"
                data-testid="budget-range-slider"
                min="500"
                max="25000"
                step="500"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: Number(e.target.value) })}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>$500</span>
                <span>$12,500</span>
                <span>$25,000</span>
              </div>
            </div>

            {/* Checkboxes: Skills & Capabilities */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">
                Testing Skills Focus (Multiple Checkbox Test)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'automation', label: 'E2E Automation' },
                  { id: 'performance', label: 'Load & Stress' },
                  { id: 'security', label: 'AppSec / DAST' },
                  { id: 'accessibility', label: 'WCAG a11y' }
                ].map((s) => (
                  <label
                    key={s.id}
                    id={`skill-checkbox-label-${s.id}`}
                    className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-700 text-xs text-slate-300"
                  >
                    <input
                      type="checkbox"
                      id={`skill-${s.id}-checkbox`}
                      data-testid={`skill-${s.id}`}
                      checked={formData.skills.includes(s.id)}
                      onChange={() => handleSkillToggle(s.id)}
                      className="accent-blue-500 rounded"
                    />
                    <span>{s.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Terms and conditions */}
            <div>
              <label 
                id="terms-label"
                className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300"
              >
                <input
                  type="checkbox"
                  id="terms-checkbox"
                  data-testid="terms-checkbox"
                  checked={formData.agreeTerms}
                  onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                  className="mt-0.5 accent-blue-500 rounded"
                />
                <span>
                  I acknowledge this is a QA test environment and consent to mock validation workflows.
                </span>
              </label>
              {errors.agreeTerms && (
                <p id="terms-error-msg" className="mt-1 text-xs text-rose-400">{errors.agreeTerms}</p>
              )}
            </div>

            {/* Network delay toggle */}
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">Simulate Network Latency (1.4s spinner on submit)</span>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  id="simulate-delay-checkbox"
                  checked={formData.simulateDelay}
                  onChange={(e) => setFormData({ ...formData, simulateDelay: e.target.checked })}
                  className="accent-blue-500"
                />
                <span className="text-slate-300 font-mono text-[11px]">Enabled</span>
              </label>
            </div>

            {/* Form Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                id="submit-form-btn"
                data-testid="submit-form-button"
                disabled={submitting}
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800/50 text-white font-semibold text-sm shadow-lg shadow-blue-500/20 transition disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Data...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Test Form</span>
                  </>
                )}
              </button>

              <button
                type="button"
                id="reset-form-btn"
                data-testid="reset-form-button"
                onClick={handleReset}
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm border border-slate-700 transition flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>
          </form>
        </div>

        {/* Live State Inspector Panel */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-blue-400" />
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Live DOM & Form State</h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                JSON Inspector
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-300 overflow-x-auto max-h-80">
                <pre id="form-json-preview">
                  {JSON.stringify(formData, null, 2)}
                </pre>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <div className="text-[11px] font-semibold text-slate-400 mb-1">Automation Validation Tips:</div>
                <ul className="text-[10px] text-slate-400 space-y-1 list-disc pl-3">
                  <li>Assert <code className="text-blue-400">#username-status</code> contains text 'available'</li>
                  <li>Verify <code className="text-blue-400">#tax-id-input</code> is hidden until Business radio clicked</li>
                  <li>Target submit with <code className="text-blue-400">#submit-form-btn</code></li>
                  <li>Catch success alert with <code className="text-blue-400">#form-submission-alert</code></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
