import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Building2, 
  GraduationCap, 
  BookOpen, 
  CreditCard, 
  Bell, 
  User, 
  LogOut, 
  ShieldCheck, 
  Menu, 
  X,
  Bot
} from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', icon: Building2 },
    { name: 'Admissions', path: '/admissions', icon: GraduationCap },
    { name: 'Syllabus', path: '/syllabus', icon: BookOpen },
    { name: 'Fee Structure', path: '/fees', icon: CreditCard },
    { name: 'Notices', path: '/notices', icon: Bell },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top Gov Branding Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 sm:px-8 border-b border-slate-800 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <ShieldCheck className="w-3 h-3 mr-1" /> Govt. Approved Higher Education Portal
          </span>
          <span className="hidden md:inline text-slate-400">National Institutional Ranking Framework (NIRF) Grade A+</span>
        </div>
        <div className="flex items-center space-x-4 text-slate-300">
          <span className="hover:text-white cursor-pointer">A- | A+</span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline hover:text-white cursor-pointer">Language: English</span>
        </div>
      </div>

      {/* Main Official Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-blue-950 text-white px-4 sm:px-8 py-3.5 flex justify-between items-center border-b border-slate-800">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 p-0.5 shadow-lg shadow-amber-500/20">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Govt. Autonomous Engineering College
            </h1>
            <p className="text-xs text-amber-400 font-medium tracking-wide">
              Student Assistance & Administration Portal
            </p>
          </div>
        </Link>

        {/* Desktop Nav Actions */}
        <div className="hidden lg:flex items-center space-x-6">
          <nav className="flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    active
                      ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="h-6 w-px bg-slate-700" />

          {/* Auth Button / Dashboard Link */}
          {user ? (
            <div className="flex items-center space-x-3">
              <Link
                to={user.role === 'admin' ? '/admin' : '/student'}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-md transition-all"
              >
                <User className="w-4 h-4" />
                <span>{user.role === 'admin' ? 'Admin Portal' : 'Student Portal'}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg shadow-md transition-all"
              >
                Apply / Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="lg:hidden flex items-center space-x-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 text-white border-b border-slate-800 px-4 py-4 space-y-3">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium ${
                  isActive(link.path) ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{link.name}</span>
              </Link>
            );
          })}

          <div className="pt-3 border-t border-slate-800">
            {user ? (
              <div className="space-y-2">
                <Link
                  to={user.role === 'admin' ? '/admin' : '/student'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-2.5 bg-blue-600 text-white rounded-lg font-semibold"
                >
                  {user.role === 'admin' ? 'Admin Portal' : 'Student Portal'}
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-center py-2 text-rose-400 hover:bg-slate-800 rounded-lg text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2 bg-slate-800 text-slate-200 rounded-lg text-sm font-medium"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2 bg-amber-500 text-slate-950 rounded-lg text-sm font-bold"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
