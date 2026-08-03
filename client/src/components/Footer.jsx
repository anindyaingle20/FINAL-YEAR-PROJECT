import React from 'react';
import { ShieldCheck, Phone, Mail, MapPin, ExternalLink, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-white font-bold text-lg">
              <Award className="w-6 h-6 text-amber-500" />
              <span>Govt. Engineering Portal</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Official Student Assistance & College Administration Portal providing seamless digital services for Admissions, Course Syllabi, Fee Payments, and AI-driven Student Query Support.
            </p>
            <div className="flex items-center space-x-2 text-xs text-amber-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>ISO 9001:2015 Certified Educational Institution</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-xs uppercase tracking-wider text-amber-400">Quick Navigation</h3>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/" className="hover:text-white transition-colors">Portal Home</Link></li>
              <li><Link to="/admissions" className="hover:text-white transition-colors">Online Admission Portal 2026-27</Link></li>
              <li><Link to="/syllabus" className="hover:text-white transition-colors">Academic Syllabus & Curriculum</Link></li>
              <li><Link to="/fees" className="hover:text-white transition-colors">Fee Structure & Online Receipts</Link></li>
              <li><Link to="/notices" className="hover:text-white transition-colors">Official Notice Board & Circulars</Link></li>
            </ul>
          </div>

          {/* Col 3: Student Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-xs uppercase tracking-wider text-amber-400">Student Services</h3>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/student" className="hover:text-white transition-colors">Student Dashboard</Link></li>
              <li><Link to="/admin" className="hover:text-white transition-colors">Faculty & Admin Login</Link></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">National Digital Library (NDLI)</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">AICTE / UGC Grievance Cell</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">Anti-Ragging Committee & Helpline</span></li>
            </ul>
          </div>

          {/* Col 4: Contact info */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-xs uppercase tracking-wider text-amber-400">Contact & Support</h3>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Government Autonomous College Campus, University Rd, Institutional Area</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Helpline: +91 (011) 2765-4321 / 4322</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Email: support@college-portal.gov.in</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 space-y-3 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Government Autonomous College Administration. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Use</span>
            <span className="hover:text-slate-400 cursor-pointer">Accessibility Statement</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
