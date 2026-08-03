import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  BookOpen, 
  CreditCard, 
  Bell, 
  Award, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Users, 
  CheckCircle2, 
  FileText,
  Calendar,
  Search,
  ExternalLink
} from 'lucide-react';

export const Home = () => {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/notices')
      .then(res => res.json())
      .then(data => {
        if (data.success) setNotices(data.notices);
      })
      .catch(err => console.error(err));
  }, []);

  const quickTiles = [
    {
      title: 'Online Admissions 2026-27',
      desc: 'Submit new student application, check eligibility & seat availability.',
      icon: GraduationCap,
      link: '/admissions',
      color: 'from-blue-600 to-indigo-700',
      badge: 'Open Now'
    },
    {
      title: 'Syllabus & Curriculum',
      desc: 'Semester-wise course outline for B.Tech, M.Tech, and Diploma courses.',
      icon: BookOpen,
      link: '/syllabus',
      color: 'from-emerald-600 to-teal-700',
      badge: 'Updated'
    },
    {
      title: 'Fee Structure & Payments',
      desc: 'Detailed tuition, exam, and library fee breakdown with online receipts.',
      icon: CreditCard,
      link: '/fees',
      color: 'from-purple-600 to-indigo-800',
      badge: 'Notice'
    },
    {
      title: 'Official Announcements',
      desc: 'Circulars, examination schedules, placement drives, and holiday lists.',
      icon: Bell,
      link: '/notices',
      color: 'from-amber-600 to-orange-700',
      badge: 'Live'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* Ticker Announcement Bar */}
      <div className="bg-amber-500 text-slate-950 font-semibold px-4 py-2 text-xs flex items-center shadow-inner overflow-hidden">
        <div className="shrink-0 flex items-center font-bold uppercase tracking-wider bg-slate-950 text-amber-400 px-2.5 py-0.5 rounded mr-3 text-[10px]">
          <Bell className="w-3.5 h-3.5 mr-1" /> Latest Updates
        </div>
        <div className="whitespace-nowrap overflow-x-auto scrollbar-none flex space-x-8 animate-pulse">
          {notices.length > 0 ? (
            notices.slice(0, 3).map((n) => (
              <span key={n._id} className="inline-flex items-center space-x-2">
                <span className="font-semibold">{n.title}</span>
                <span className="text-slate-800 text-[11px]">({n.category})</span>
              </span>
            ))
          ) : (
            <span>Admissions open for Academic Session 2026-2027. Apply before August 25th.</span>
          )}
        </div>
      </div>

      {/* Hero Banner Section */}
      <section className="relative gov-gradient text-white overflow-hidden py-16 lg:py-24">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-semibold border border-amber-500/30">
                <Award className="w-4 h-4" />
                <span>NAAC Accredited Grade A+ Autonomous Institution</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
                Empowering Students through <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">Digital Education Governance</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Welcome to the official Government Engineering College Student Assistance & Administration Portal. Access your admission status, semester syllabus, fee receipts, and interactive AI Chatbot support 24/7.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/admissions"
                  className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 flex items-center space-x-2 transition-all transform hover:-translate-y-0.5"
                >
                  <GraduationCap className="w-5 h-5" />
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>

                <Link
                  to="/student"
                  className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 flex items-center space-x-2 transition-all"
                >
                  <Users className="w-5 h-5 text-amber-400" />
                  <span>Student Portal Login</span>
                </Link>
              </div>

              {/* Stats badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 text-left">
                <div>
                  <div className="text-2xl font-bold text-amber-400">12,500+</div>
                  <div className="text-xs text-slate-400">Enrolled Students</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-400">98.4%</div>
                  <div className="text-xs text-slate-400">Placement Rate</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-400">150+</div>
                  <div className="text-xs text-slate-400">Faculty Members</div>
                </div>
              </div>
            </div>

            {/* Right Card Mockup */}
            <div className="lg:col-span-5">
              <div className="glass-dark p-6 rounded-2xl shadow-2xl space-y-5 border border-slate-700">
                <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-500/30">
                      <ShieldCheck className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-white">Digital Student Desk</h3>
                      <p className="text-[11px] text-slate-400">Instant Verification System</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                    Active
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                    <div>
                      <div className="text-slate-400 text-[11px]">Next Semester Exam</div>
                      <div className="font-semibold text-white">Autumn Semester 2026</div>
                    </div>
                    <span className="text-amber-400 font-bold">Sept 20</span>
                  </div>

                  <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                    <div>
                      <div className="text-slate-400 text-[11px]">Fee Payment Deadline</div>
                      <div className="font-semibold text-white">No Late Penalty</div>
                    </div>
                    <span className="text-emerald-400 font-bold">Sept 30</span>
                  </div>

                  <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                    <div>
                      <div className="text-slate-400 text-[11px]">AI Assistant Query Desk</div>
                      <div className="font-semibold text-white">Automated Answers</div>
                    </div>
                    <span className="text-blue-400 font-bold">24 / 7 Live</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Quick Services Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Portal Key Services & Portals
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Access centralized student and administrative services with ease.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickTiles.map((tile, i) => {
            const Icon = tile.icon;
            return (
              <Link
                key={i}
                to={tile.link}
                className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tile.color} flex items-center justify-center text-white shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                      {tile.badge}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-amber-600 transition-colors">
                    {tile.title}
                  </h3>
                  <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                    {tile.desc}
                  </p>
                </div>
                <div className="mt-6 flex items-center text-xs font-bold text-amber-600 group-hover:translate-x-1 transition-transform">
                  <span>Explore Portal</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Academic Programs */}
      <section className="bg-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Engineering & Technology Departments</h2>
              <p className="text-slate-600 text-sm mt-1">Approved by AICTE and affiliated to State Technological University.</p>
            </div>
            <Link to="/syllabus" className="mt-4 md:mt-0 text-sm font-semibold text-blue-700 hover:underline flex items-center gap-1">
              <span>View All Syllabi</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Computer Science & Engineering', code: 'CSE', seats: 120, duration: '4 Years B.Tech' },
              { name: 'Information Technology', code: 'IT', seats: 60, duration: '4 Years B.Tech' },
              { name: 'Electronics & Communication', code: 'ECE', seats: 90, duration: '4 Years B.Tech' },
            ].map((dept, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex justify-between items-center">
                  <span className="px-3 py-1 bg-amber-100 text-amber-900 font-bold rounded-lg text-xs">
                    {dept.code}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{dept.duration}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{dept.name}</h3>
                <div className="flex justify-between items-center text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <span>Intake Capacity: <strong>{dept.seats} Seats</strong></span>
                  <Link to="/admissions" className="text-blue-600 font-semibold hover:underline">Apply Now</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
