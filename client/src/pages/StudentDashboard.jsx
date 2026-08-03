import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  GraduationCap, 
  BookOpen, 
  CreditCard, 
  Bot, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Download,
  FileText
} from 'lucide-react';
import ChatbotWidget from '../components/ChatbotWidget';

export const StudentDashboard = () => {
  const { user } = useAuth();
  const [myAdmissions, setMyAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/admissions')
      .then(res => res.json())
      .then(data => {
        if (data.success && user) {
          // Filter applications by student email or show top application
          const userApps = data.admissions.filter(a => a.email.toLowerCase() === user.email.toLowerCase());
          setMyAdmissions(userApps.length > 0 ? userApps : [data.admissions[0]]);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [user]);

  const activeApp = myAdmissions[0] || {
    applicationNo: 'ADM-809123',
    course: 'B.Tech Computer Science & Engineering',
    status: 'Approved',
    appliedDate: '2026-07-15T10:30:00Z',
    remarks: 'Documents verified. Eligibility criteria matched.'
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-2xl shadow-lg">
              {user?.name ? user.name[0] : 'S'}
            </div>
            <div>
              <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[11px] font-semibold">
                Student Portal • Active Profile
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
                Welcome back, {user?.name || 'Student'}!
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                ID: <strong>{user?.studentId || 'STU-202601'}</strong> • Dept: <strong>{user?.department || 'Computer Science'}</strong>
              </p>
            </div>
          </div>

          <div className="mt-4 md:mt-0 flex gap-3 text-xs">
            <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 text-right">
              <span className="text-slate-400 block text-[11px]">Academic Status</span>
              <span className="font-bold text-emerald-400">Regular Enrolled</span>
            </div>
          </div>
        </div>

        {/* Dashboard Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 8 Cols */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Admission Status Tracker */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                  My Admission Application Status
                </h2>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  activeApp.status === 'Approved'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}>
                  {activeApp.status}
                </span>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Application No:</span>
                    <strong className="text-slate-800 text-sm">{activeApp.applicationNo}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Applied Course:</span>
                    <strong className="text-slate-800 text-sm">{activeApp.course}</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200">
                  <span className="text-slate-400 block text-[11px]">Admin Remarks:</span>
                  <p className="text-slate-700 font-medium italic mt-0.5">{activeApp.remarks || 'Application under review.'}</p>
                </div>
              </div>
            </div>

            {/* Fee Payment Dues */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-purple-600" />
                  Semester Dues & Fee Statement
                </h2>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  Paid / No Pending Dues
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block text-[11px]">Autumn Sem Tuition</span>
                  <span className="text-base font-extrabold text-slate-900">₹45,000</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block text-[11px]">Exam & Lab Charges</span>
                  <span className="text-base font-extrabold text-slate-900">₹5,000</span>
                </div>
                <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200">
                  <span className="text-emerald-700 block text-[11px]">Total Paid Amount</span>
                  <span className="text-base font-extrabold text-emerald-900">₹50,000</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                <span className="text-slate-500">Transaction ID: TXN-20260718-8812</span>
                <button
                  onClick={() => alert('Downloading official fee receipt receipt_2026.pdf')}
                  className="text-blue-600 font-bold hover:underline flex items-center gap-1"
                >
                  <Download className="w-4 h-4" /> Download Official Receipt
                </button>
              </div>
            </div>

            {/* Quick Enrolled Syllabus */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-600" />
                Current Semester Courses
              </h2>
              <div className="space-y-2 text-xs">
                {[
                  { code: 'CS101', name: 'Data Structures & Algorithms', credits: 4 },
                  { code: 'CS102', name: 'Database Management Systems', credits: 4 },
                  { code: 'CS103', name: 'Computer Networks & Security', credits: 4 },
                ].map((c, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <div>
                      <span className="font-bold text-blue-700 mr-2">[{c.code}]</span>
                      <span className="font-semibold text-slate-800">{c.name}</span>
                    </div>
                    <span className="text-slate-500 font-medium">{c.credits} Credits</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right 4 Cols: Integrated AI Student Assistant */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white p-6 rounded-2xl shadow-xl border border-slate-800">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Need Quick Answers?</h3>
                  <p className="text-[11px] text-slate-400">Ask Student AI Assistant</p>
                </div>
              </div>

              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Get instant information on examination schedules, fee waivers, syllabus downloads, and college helpline.
              </p>

              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                  <span className="text-amber-400 font-semibold block mb-0.5">Quick Voice/Chat Prompts:</span>
                  <ul className="text-slate-300 space-y-1 list-disc list-inside text-[11px]">
                    <li>"When is the fee deadline?"</li>
                    <li>"Show CSE 3rd sem syllabus"</li>
                    <li>"Where is Dean's office?"</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      <ChatbotWidget />
    </div>
  );
};

export default StudentDashboard;
