import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Building2, 
  Users, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  FileText, 
  Plus, 
  Bell, 
  BookOpen, 
  CreditCard,
  ShieldCheck,
  Search
} from 'lucide-react';

export const AdminDashboard = () => {
  const { token } = useAuth();
  const [admissions, setAdmissions] = useState([]);
  const [notices, setNotices] = useState([]);
  const [syllabi, setSyllabi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('admissions');

  // Form states
  const [noticeForm, setNoticeForm] = useState({ title: '', content: '', category: 'General', isImportant: false });
  const [syllabusForm, setSyllabusForm] = useState({ courseCode: '', courseName: '', department: 'Computer Science & Engineering', semester: 1, credits: 4, topics: '' });

  const [msg, setMsg] = useState(null);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [admRes, notRes, sylRes] = await Promise.all([
        fetch('http://localhost:5000/api/admissions'),
        fetch('http://localhost:5000/api/notices'),
        fetch('http://localhost:5000/api/syllabus')
      ]);

      const admData = await admRes.json();
      const notData = await notRes.json();
      const sylData = await sylRes.json();

      if (admData.success) setAdmissions(admData.admissions);
      if (notData.success) setNotices(notData.notices);
      if (sylData.success) setSyllabi(sylData.syllabus);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAdmissionStatus = async (id, status, remarks) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admissions/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status, remarks: remarks || `Application marked as ${status}` })
      });
      const data = await res.json();
      if (data.success) {
        setMsg(`Admission ${id} updated to ${status}`);
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePostNotice = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/notices', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(noticeForm)
      });
      const data = await res.json();
      if (data.success) {
        setMsg('Official Notice published successfully!');
        setNoticeForm({ title: '', content: '', category: 'General', isImportant: false });
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddSyllabus = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/syllabus', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(syllabusForm)
      });
      const data = await res.json();
      if (data.success) {
        setMsg('New Course Syllabus published!');
        setSyllabusForm({ courseCode: '', courseName: '', department: 'Computer Science & Engineering', semester: 1, credits: 4, topics: '' });
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const pendingCount = admissions.filter(a => a.status === 'Pending').length;
  const approvedCount = admissions.filter(a => a.status === 'Approved').length;

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Admin Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
              <ShieldCheck className="w-4 h-4" /> Administration Control Panel
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">College Admin Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Manage Admissions, Course Syllabi, Dues, and Official Circulars.</p>
          </div>
        </div>

        {/* System Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-500 font-bold uppercase">Total Applications</span>
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">{admissions.length}</div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-1">Active Session 2026-27</div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-500 font-bold uppercase">Pending Verification</span>
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
            <div className="text-3xl font-extrabold text-amber-600 mt-2">{pendingCount}</div>
            <div className="text-[11px] text-amber-700 font-semibold mt-1">Requires Approval</div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-500 font-bold uppercase">Approved Admissions</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-3xl font-extrabold text-emerald-600 mt-2">{approvedCount}</div>
            <div className="text-[11px] text-slate-500 font-semibold mt-1">Seats Allocated</div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-500 font-bold uppercase">Published Circulars</span>
              <Bell className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">{notices.length}</div>
            <div className="text-[11px] text-purple-600 font-semibold mt-1">Notice Board Live</div>
          </div>
        </div>

        {msg && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl flex justify-between items-center">
            <span>{msg}</span>
            <button onClick={() => setMsg(null)} className="text-emerald-900">Dismiss</button>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 flex space-x-2">
          <button
            onClick={() => setActiveTab('admissions')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'admissions' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Admissions Desk ({admissions.length})
          </button>
          <button
            onClick={() => setActiveTab('notices')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'notices' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Notice Publisher
          </button>
          <button
            onClick={() => setActiveTab('syllabus')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'syllabus' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Syllabus Manager
          </button>
        </div>

        {/* Tab Content 1: Admissions Desk */}
        {activeTab === 'admissions' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="font-bold text-slate-900 text-base">Student Admission Applications</h2>
              <span className="text-xs text-slate-500">Real-time database sync</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-900 font-bold uppercase text-[10px] border-b border-slate-200">
                  <tr>
                    <th className="p-4">App No</th>
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Course</th>
                    <th className="p-4">Marks %</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {admissions.map((adm) => (
                    <tr key={adm._id} className="hover:bg-slate-50">
                      <td className="p-4 font-bold text-slate-900">{adm.applicationNo}</td>
                      <td className="p-4 font-semibold">{adm.studentName}<div className="text-[10px] text-slate-400">{adm.email}</div></td>
                      <td className="p-4">{adm.course}</td>
                      <td className="p-4 font-bold text-blue-700">{adm.marks}%</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                          adm.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                          adm.status === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {adm.status}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => handleUpdateAdmissionStatus(adm._id, 'Approved', 'Eligibility verified. Admission confirmed.')}
                          className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-colors"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleUpdateAdmissionStatus(adm._id, 'Rejected', 'Does not meet minimum cutoff percentage.')}
                          className="px-3 py-1 bg-rose-600 text-white rounded-lg font-bold hover:bg-rose-700 transition-colors"
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab Content 2: Notice Publisher */}
        {activeTab === 'notices' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <h2 className="font-bold text-slate-900 text-base">Publish Official Notice</h2>
              <form onSubmit={handlePostNotice} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Notice Title *</label>
                  <input
                    type="text"
                    required
                    value={noticeForm.title}
                    onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                    placeholder="e.g. Exam Schedule Released"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={noticeForm.category}
                    onChange={(e) => setNoticeForm({ ...noticeForm, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  >
                    <option value="Admission">Admission</option>
                    <option value="Fee">Fee</option>
                    <option value="Exam">Exam</option>
                    <option value="Academic">Academic</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Content Details *</label>
                  <textarea
                    rows="4"
                    required
                    value={noticeForm.content}
                    onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
                    placeholder="Enter full notice description..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  ></textarea>
                </div>
                <label className="flex items-center space-x-2 text-slate-700 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={noticeForm.isImportant}
                    onChange={(e) => setNoticeForm({ ...noticeForm, isImportant: e.target.checked })}
                    className="w-4 h-4 text-amber-500 rounded"
                  />
                  <span>Mark as High Priority / Ticker Highlight</span>
                </label>
                <button type="submit" className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 font-bold text-slate-950 rounded-xl transition-colors">
                  Publish to Notice Board
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="font-bold text-slate-900 text-base mb-4">Published Circulars ({notices.length})</h2>
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-2">
                {notices.map(n => (
                  <div key={n._id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-slate-900">{n.title}</span>
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-900 rounded font-semibold text-[10px]">{n.category}</span>
                    </div>
                    <p className="text-slate-600 line-clamp-2">{n.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab Content 3: Syllabus Manager */}
        {activeTab === 'syllabus' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <h2 className="font-bold text-slate-900 text-base">Add New Course Syllabus</h2>
              <form onSubmit={handleAddSyllabus} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Course Code *</label>
                  <input
                    type="text"
                    required
                    value={syllabusForm.courseCode}
                    onChange={(e) => setSyllabusForm({ ...syllabusForm, courseCode: e.target.value })}
                    placeholder="e.g. CS104"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Course Name *</label>
                  <input
                    type="text"
                    required
                    value={syllabusForm.courseName}
                    onChange={(e) => setSyllabusForm({ ...syllabusForm, courseName: e.target.value })}
                    placeholder="e.g. Operating Systems"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Semester</label>
                    <input
                      type="number"
                      value={syllabusForm.semester}
                      onChange={(e) => setSyllabusForm({ ...syllabusForm, semester: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Credits</label>
                    <input
                      type="number"
                      value={syllabusForm.credits}
                      onChange={(e) => setSyllabusForm({ ...syllabusForm, credits: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Topics (comma separated)</label>
                  <input
                    type="text"
                    value={syllabusForm.topics}
                    onChange={(e) => setSyllabusForm({ ...syllabusForm, topics: e.target.value })}
                    placeholder="Process Scheduling, Memory Management, Deadlocks"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <button type="submit" className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 font-bold text-white rounded-xl transition-colors">
                  Add Course to Syllabus Portal
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="font-bold text-slate-900 text-base mb-4">Course Registry ({syllabi.length})</h2>
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-2">
                {syllabi.map(s => (
                  <div key={s._id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-blue-700">{s.courseCode}: {s.courseName}</span>
                      <span className="px-2 py-0.5 bg-slate-200 text-slate-800 rounded font-semibold text-[10px]">Sem {s.semester} • {s.credits} Credits</span>
                    </div>
                    <p className="text-slate-500 text-[11px]">{s.department}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;
