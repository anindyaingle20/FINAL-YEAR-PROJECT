import React, { useState, useEffect } from 'react';
import { BookOpen, Download, Filter, Search, Award, CheckCircle } from 'lucide-react';

export const SyllabusPage = () => {
  const [syllabusList, setSyllabusList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedSem, setSelectedSem] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSyllabus();
  }, [selectedDept, selectedSem]);

  const fetchSyllabus = async () => {
    setLoading(true);
    try {
      let url = 'http://localhost:5000/api/syllabus?';
      if (selectedDept) url += `department=${encodeURIComponent(selectedDept)}&`;
      if (selectedSem) url += `semester=${selectedSem}&`;

      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setSyllabusList(data.syllabus);
      }
    } catch (err) {
      console.error('Failed to load syllabus:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSyllabi = syllabusList.filter(item => 
    item.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.courseCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
              <BookOpen className="w-4 h-4" /> Autonomous Academic Curriculum 2026
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">Course Syllabus & Curriculum</h1>
            <p className="text-slate-400 text-sm mt-1">Download official course handbooks, semester outlines, and topic guidelines.</p>
          </div>
          <div className="mt-4 md:mt-0 text-xs bg-slate-800 px-4 py-2 rounded-xl text-slate-300">
            Total Courses Listed: <strong className="text-amber-400 text-sm">{syllabusList.length}</strong>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Filter by Department</label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Departments</option>
              <option value="Computer Science">Computer Science & Engineering</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics & Communication</option>
              <option value="Mechanical">Mechanical Engineering</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Filter by Semester</label>
            <select
              value={selectedSem}
              onChange={(e) => setSelectedSem(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Semesters</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
                <option key={s} value={s}>Semester {s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Search Course Name / Code</label>
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search e.g. CS101, Data Structures..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>
          </div>
        </div>

        {/* Syllabus Grid */}
        {loading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-slate-900 mx-auto"></div>
            <p className="text-sm text-slate-500 mt-3">Loading curriculum data...</p>
          </div>
        ) : filteredSyllabi.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSyllabi.map((syl) => (
              <div key={syl._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-900 font-bold text-xs rounded-lg">
                      {syl.courseCode}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md">
                      Semester {syl.semester} • {syl.credits} Credits
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{syl.courseName}</h3>
                  <p className="text-xs text-amber-600 font-medium mt-0.5">{syl.department}</p>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <h4 className="text-xs font-bold text-slate-700 uppercase mb-2">Core Modules / Topics Covered:</h4>
                    <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-600">
                      {syl.topics && syl.topics.map((topic, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                  <span className="text-slate-500">Updated for 2026 Academic Year</span>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Downloading PDF Syllabus for ${syl.courseCode}: ${syl.courseName}`);
                    }}
                    className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg flex items-center space-x-1.5 transition-colors"
                  >
                    <Download className="w-4 h-4 text-amber-400" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 text-slate-500">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="font-semibold text-slate-700">No syllabus found for selected filters.</p>
            <p className="text-xs mt-1">Try selecting a different department or clear your search terms.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default SyllabusPage;
