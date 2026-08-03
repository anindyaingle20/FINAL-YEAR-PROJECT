import React, { useState, useEffect } from 'react';
import { CreditCard, Calendar, CheckCircle2, ShieldCheck, Download, Calculator } from 'lucide-react';

export const FeesPage = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fee Estimator
  const [selectedCourseFee, setSelectedCourseFee] = useState(50000);
  const [includeHostel, setIncludeHostel] = useState(false);
  const [includeBus, setIncludeBus] = useState(false);
  const [categoryScholarship, setCategoryScholarship] = useState(0);

  useEffect(() => {
    fetch('http://localhost:5000/api/fees')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setFees(data.fees);
          if (data.fees.length > 0) {
            setSelectedCourseFee(data.fees[0].totalAmount);
          }
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const totalEstimate = Math.max(
    0,
    selectedCourseFee + (includeHostel ? 35000 : 0) + (includeBus ? 8000 : 0) - categoryScholarship
  );

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
              <CreditCard className="w-4 h-4" /> Academic Fee Schedule 2026-2027
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">Fee Structure & Online Receipts</h1>
            <p className="text-slate-400 text-sm mt-1">Clear breakdown of tuition fees, examination fees, and semester dues.</p>
          </div>
          <div className="mt-4 md:mt-0 text-right bg-slate-800 p-4 rounded-xl border border-slate-700">
            <span className="block text-xs text-slate-400">Autumn Semester Due Date:</span>
            <span className="font-bold text-amber-400 text-lg">September 30, 2026</span>
          </div>
        </div>

        {/* Fee Structures Grid */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-6">Course Fee Structure Breakdown</h2>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-slate-900 mx-auto"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {fees.map((fee) => (
                <div key={fee._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="px-2.5 py-0.5 bg-slate-100 text-slate-800 text-[11px] font-bold rounded">
                        {fee.feeCode}
                      </span>
                      <span className="text-xs text-amber-600 font-semibold">{fee.academicYear}</span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-base leading-snug">{fee.course}</h3>

                    <div className="my-4 space-y-2 text-xs border-t border-b border-slate-100 py-3">
                      <div className="flex justify-between text-slate-600">
                        <span>Tuition Fee:</span>
                        <span className="font-semibold text-slate-900">₹{fee.tuitionFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Exam & Portal Fee:</span>
                        <span className="font-semibold text-slate-900">₹{fee.examFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Library & Lab Fee:</span>
                        <span className="font-semibold text-slate-900">₹{fee.libraryFee.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-xs text-slate-500 font-medium">Total / Semester</span>
                      <span className="text-xl font-black text-blue-700">₹{fee.totalAmount.toLocaleString()}</span>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between items-center">
                      <span>Due: {fee.dueDate}</span>
                      <button
                        onClick={() => alert(`Official Fee Structure Receipt for ${fee.course} downloaded.`)}
                        className="text-blue-600 font-bold hover:underline"
                      >
                        Download Schedule
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Fee Estimator Section */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-blue-950 text-white rounded-2xl p-8 shadow-xl border border-slate-800">
          <h2 className="text-xl font-bold text-amber-400 mb-6 flex items-center gap-2">
            <Calculator className="w-6 h-6" />
            Interactive Semester Fee Estimator
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Select Base Course Fee</label>
                <select
                  value={selectedCourseFee}
                  onChange={(e) => setSelectedCourseFee(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-slate-800 text-white rounded-xl border border-slate-700 text-sm"
                >
                  {fees.map(f => (
                    <option key={f._id} value={f.totalAmount}>{f.course} (₹{f.totalAmount.toLocaleString()}/sem)</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <label className="flex items-center space-x-3 p-3 bg-slate-800/80 rounded-xl border border-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeHostel}
                    onChange={(e) => setIncludeHostel(e.target.checked)}
                    className="w-4 h-4 text-amber-500 rounded focus:ring-amber-400"
                  />
                  <div>
                    <span className="font-semibold text-white block">Hostel & Mess Facility</span>
                    <span className="text-[11px] text-slate-400">+ ₹35,000 / semester</span>
                  </div>
                </label>

                <label className="flex items-center space-x-3 p-3 bg-slate-800/80 rounded-xl border border-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeBus}
                    onChange={(e) => setIncludeBus(e.target.checked)}
                    className="w-4 h-4 text-amber-500 rounded focus:ring-amber-400"
                  />
                  <div>
                    <span className="font-semibold text-white block">Campus Bus Transport</span>
                    <span className="text-[11px] text-slate-400">+ ₹8,000 / semester</span>
                  </div>
                </label>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Scholarship / Fee Waiver Category</label>
                <select
                  value={categoryScholarship}
                  onChange={(e) => setCategoryScholarship(Number(e.target.value))}
                  className="w-full px-4 py-2 bg-slate-800 text-white rounded-xl border border-slate-700 text-xs"
                >
                  <option value="0">Standard / No Waiver</option>
                  <option value="15000">Merit Scholarship (Top 10% Score) - Waiver ₹15,000</option>
                  <option value="25000">Post-Matric Govt Scholarship - Waiver ₹25,000</option>
                </select>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-800 p-6 rounded-2xl border border-slate-700 text-center space-y-3">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Estimated Net Fee Payable</span>
              <div className="text-4xl font-black text-amber-400">
                ₹{totalEstimate.toLocaleString()}
              </div>
              <p className="text-[11px] text-slate-400">Includes Tuition, Laboratory, Exam Charges & Selected Add-ons.</p>
              <button
                onClick={() => alert(`Payment Gateway integration: Net Amount ₹${totalEstimate}`)}
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm rounded-xl transition-colors"
              >
                Proceed to Pay Online
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default FeesPage;
