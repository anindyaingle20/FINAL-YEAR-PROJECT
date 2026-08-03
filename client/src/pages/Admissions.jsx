import React, { useState } from 'react';
import { GraduationCap, CheckCircle2, AlertCircle, Send, Calculator, FileCheck, ShieldAlert } from 'lucide-react';

export const Admissions = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    phone: '',
    course: 'B.Tech Computer Science & Engineering',
    marks: '',
    category: 'General',
    address: ''
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  // Calculator State
  const [calcMarks, setCalcMarks] = useState('');
  const [calcCourse, setCalcCourse] = useState('CSE');
  const [calcResult, setCalcResult] = useState(null);

  const coursesList = [
    'B.Tech Computer Science & Engineering',
    'B.Tech Information Technology',
    'B.Tech Electronics & Communication',
    'B.Tech Mechanical Engineering',
    'M.Tech Computer Science',
    'Diploma in Computer Engineering'
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const res = await fetch('http://localhost:5000/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.message || 'Submission failed');
      }

      setSuccessMsg(`Application Submitted Successfully! Your Application ID is ${data.admission.applicationNo}`);
      setFormData({
        studentName: '',
        email: '',
        phone: '',
        course: 'B.Tech Computer Science & Engineering',
        marks: '',
        category: 'General',
        address: ''
      });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const calculateEligibility = (e) => {
    e.preventDefault();
    const score = parseFloat(calcMarks);
    if (isNaN(score)) {
      setCalcResult({ status: 'Invalid', message: 'Please enter valid percentage score.' });
      return;
    }

    let minCutoff = 60;
    if (calcCourse === 'CSE') minCutoff = 75;
    else if (calcCourse === 'IT') minCutoff = 70;
    else if (calcCourse === 'ECE') minCutoff = 65;

    if (score >= minCutoff) {
      setCalcResult({
        status: 'Eligible',
        message: `High Probability of Admission! Your score of ${score}% exceeds the expected cutoff of ${minCutoff}% for ${calcCourse}.`
      });
    } else {
      setCalcResult({
        status: 'Borderline',
        message: `Your score of ${score}% is below the general cutoff of ${minCutoff}%. You may consider management or reserved quota seats.`
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header Title */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-semibold">
              <GraduationCap className="w-4 h-4" /> Academic Session 2026 - 2027
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">Online Admission Portal</h1>
            <p className="text-slate-400 text-sm">Official Application Desk for B.Tech & Post-Graduate Admissions.</p>
          </div>
          <div className="mt-4 md:mt-0 text-right bg-slate-800 p-4 rounded-xl border border-slate-700">
            <span className="block text-xs text-slate-400">Last Date to Submit:</span>
            <span className="font-bold text-amber-400 text-lg">August 25, 2026</span>
          </div>
        </div>

        {/* Main Grid: Form + Eligibility Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 7 Cols: Application Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <FileCheck className="w-6 h-6 text-blue-600" />
              Student Admission Application Form
            </h2>

            {successMsg && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Submission Confirmed</p>
                  <p>{successMsg}</p>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Error Submitting Form</p>
                  <p>{errorMsg}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Full Student Name *</label>
                <input
                  type="text"
                  name="studentName"
                  required
                  value={formData.studentName}
                  onChange={handleInputChange}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="student@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 9876543210"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Select Desired Course *</label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    {coursesList.map((c, i) => (
                      <option key={i} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Class 12th Marks (%) *</label>
                  <input
                    type="number"
                    step="0.1"
                    name="marks"
                    required
                    value={formData.marks}
                    onChange={handleInputChange}
                    placeholder="e.g. 88.5"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="General">General / Open</option>
                  <option value="OBC">OBC (Non-Creamy Layer)</option>
                  <option value="SC">Scheduled Caste (SC)</option>
                  <option value="ST">Scheduled Tribe (ST)</option>
                  <option value="EWS">Economically Weaker Section (EWS)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Permanent Residential Address</label>
                <textarea
                  name="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter full street, city, state, pincode"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 text-sm"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center space-x-2 transition-all"
              >
                {loading ? (
                  <span>Submitting Application...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Online Application</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right 5 Cols: Eligibility Calculator & Guidelines */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Calculator Card */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white p-6 rounded-2xl shadow-xl border border-slate-800">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-amber-400">
                <Calculator className="w-5 h-5" />
                Admission Cutoff Estimator
              </h3>

              <form onSubmit={calculateEligibility} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-300 mb-1">Target Department</label>
                  <select
                    value={calcCourse}
                    onChange={(e) => setCalcCourse(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 text-xs"
                  >
                    <option value="CSE">Computer Science (CSE)</option>
                    <option value="IT">Information Technology (IT)</option>
                    <option value="ECE">Electronics (ECE)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Your 12th Percentage Score</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Enter percentage"
                    value={calcMarks}
                    onChange={(e) => setCalcMarks(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg transition-colors mt-2"
                >
                  Check Eligibility Status
                </button>
              </form>

              {calcResult && (
                <div className={`mt-4 p-3 rounded-lg border text-xs ${
                  calcResult.status === 'Eligible'
                    ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                    : 'bg-amber-950/60 border-amber-500/50 text-amber-300'
                }`}>
                  <p className="font-bold mb-1">Result: {calcResult.status}</p>
                  <p>{calcResult.message}</p>
                </div>
              )}
            </div>

            {/* Verification Checklist */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-xs space-y-3">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-600" />
                Required Application Documents
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Class 10th & 12th Marksheets</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Transfer & Migration Certificate</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Category Certificate (if applicable)</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Passport Size Photographs</li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Admissions;
