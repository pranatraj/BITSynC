import React, { useState } from 'react';
import {
  Building2,
  Calendar,
  Award,
  Briefcase,
  Bell,
  Search,
  Users,
  ChevronRight,
  ExternalLink,
  MapPin,
  Clock,
  Sparkles,
  Menu,
  X,
  BookOpen,
  Send
} from 'lucide-react';
import { MOCK_OPPORTUNITIES, CAMPUS_STATS, Opportunity } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'opportunities' | 'teammates' | 'about'>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCampus, setSelectedCampus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [modalItem, setModalItem] = useState<Opportunity | null>(null);

  // Filter opportunities
  const filteredOpportunities = MOCK_OPPORTUNITIES.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesCampus = selectedCampus === 'All' || item.campus === selectedCampus || item.campus === 'Both';
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesCampus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Banner / Announcement Bar */}
      <div className="bg-bitblue-900 text-white text-xs sm:text-sm py-2 px-4 flex justify-between items-center">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
            <span className="bg-amber-500 text-slate-900 font-semibold px-2 py-0.5 rounded text-xs">NOTICE</span>
            <p className="truncate">Mid-Semester Examinations (Spring 2025) schedule announced for Main Campus & Lalpur Unit.</p>
          </div>
          <div className="hidden md:flex items-center gap-4 text-xs text-bitblue-100">
            <span>BIT Mesra Main Campus</span>
            <span>|</span>
            <span>BIT Lalpur Extension Unit</span>
          </div>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-12 h-12 bg-bitblue-600 rounded-xl flex items-center justify-center text-white shadow-md">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-bitblue-800 tracking-tight">BITSynC</h1>
                <span className="bg-bitblue-100 text-bitblue-800 text-xs px-2 py-0.5 rounded-full font-medium">Main & Lalpur</span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">Central Campus Opportunity & Bridge Hub</p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'home' ? 'bg-bitblue-50 text-bitblue-700' : 'text-slate-600 hover:text-bitblue-600'}`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('opportunities')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'opportunities' ? 'bg-bitblue-50 text-bitblue-700' : 'text-slate-600 hover:text-bitblue-600'}`}
            >
              Opportunities Hub
            </button>
            <button
              onClick={() => setActiveTab('teammates')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'teammates' ? 'bg-bitblue-50 text-bitblue-700' : 'text-slate-600 hover:text-bitblue-600'}`}
            >
              Find Teammates
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'about' ? 'bg-bitblue-50 text-bitblue-700' : 'text-slate-600 hover:text-bitblue-600'}`}
            >
              About Hub
            </button>
          </nav>

          {/* Action / Campus Selector */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="bg-slate-100 p-1 rounded-lg flex items-center text-xs font-medium">
              <button
                onClick={() => setSelectedCampus('All')}
                className={`px-3 py-1.5 rounded-md transition-all ${selectedCampus === 'All' ? 'bg-white text-bitblue-800 shadow-sm' : 'text-slate-600'}`}
              >
                All Campuses
              </button>
              <button
                onClick={() => setSelectedCampus('Main Campus')}
                className={`px-3 py-1.5 rounded-md transition-all ${selectedCampus === 'Main Campus' ? 'bg-white text-bitblue-800 shadow-sm' : 'text-slate-600'}`}
              >
                Main Campus
              </button>
              <button
                onClick={() => setSelectedCampus('Lalpur Unit')}
                className={`px-3 py-1.5 rounded-md transition-all ${selectedCampus === 'Lalpur Unit' ? 'bg-white text-bitblue-800 shadow-sm' : 'text-slate-600'}`}
              >
                Lalpur
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3">
            <button
              onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-base font-medium ${activeTab === 'home' ? 'bg-bitblue-50 text-bitblue-700' : 'text-slate-700'}`}
            >
              Home
            </button>
            <button
              onClick={() => { setActiveTab('opportunities'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-base font-medium ${activeTab === 'opportunities' ? 'bg-bitblue-50 text-bitblue-700' : 'text-slate-700'}`}
            >
              Opportunities Hub
            </button>
            <button
              onClick={() => { setActiveTab('teammates'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-base font-medium ${activeTab === 'teammates' ? 'bg-bitblue-50 text-bitblue-700' : 'text-slate-700'}`}
            >
              Find Teammates
            </button>
            <button
              onClick={() => { setActiveTab('about'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-base font-medium ${activeTab === 'about' ? 'bg-bitblue-50 text-bitblue-700' : 'text-slate-700'}`}
            >
              About Hub
            </button>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-bitblue-900 via-bitblue-800 to-slate-900 text-white py-16 sm:py-24 px-4 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
              <div className="container mx-auto max-w-6xl relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 bg-bitblue-800/80 border border-bitblue-600/50 px-3.5 py-1.5 rounded-full text-sm text-bitblue-200">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>Unifying BIT Mesra Main Campus & Lalpur Unit</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                      Your Central Hub for <span className="text-amber-400">Campus Opportunities</span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                      Never miss a fest, hackathon, internship, or placement update again. BITSynC brings verified updates, cross-campus team formation, and real-time announcements directly to all BITians.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <button
                        onClick={() => setActiveTab('opportunities')}
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 group"
                      >
                        Explore Opportunities
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <button
                        onClick={() => setActiveTab('teammates')}
                        className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        <Users className="w-5 h-5" />
                        Find Teammates
                      </button>
                    </div>
                  </div>

                  {/* Hero Quick Search / Widget Card */}
                  <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 sm:p-8 shadow-2xl">
                    <h3 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
                      <Search className="w-5 h-5 text-amber-400" />
                      Quick Opportunity Search
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-slate-300 mb-1">Search Keywords</label>
                        <input
                          type="text"
                          placeholder="e.g. Hackathon, Microsoft, Pantheon..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-slate-300 mb-1">Select Campus</label>
                        <select
                          value={selectedCampus}
                          onChange={(e) => setSelectedCampus(e.target.value)}
                          className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400"
                        >
                          <option value="All" className="bg-slate-900">All Campuses (Main + Lalpur)</option>
                          <option value="Main Campus" className="bg-slate-900">BIT Mesra Main Campus</option>
                          <option value="Lalpur Unit" className="bg-slate-900">BIT Lalpur Extension Unit</option>
                        </select>
                      </div>
                      <button
                        onClick={() => setActiveTab('opportunities')}
                        className="w-full bg-bitblue-600 hover:bg-bitblue-500 text-white font-semibold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                      >
                        Search & Filter
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats Bar */}
            <section className="bg-white border-b border-slate-200 py-8 shadow-sm">
              <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  <div className="p-4 border-r border-slate-100 last:border-none">
                    <p className="text-3xl sm:text-4xl font-extrabold text-bitblue-800">{CAMPUS_STATS.activeStudents}</p>
                    <p className="text-sm text-slate-500 mt-1">Active Students</p>
                  </div>
                  <div className="p-4 border-r border-slate-100 last:border-none">
                    <p className="text-3xl sm:text-4xl font-extrabold text-bitblue-800">{CAMPUS_STATS.verifiedOpportunities}</p>
                    <p className="text-sm text-slate-500 mt-1">Verified Opportunities</p>
                  </div>
                  <div className="p-4 border-r border-slate-100 last:border-none">
                    <p className="text-3xl sm:text-4xl font-extrabold text-bitblue-800">{CAMPUS_STATS.partnerCompanies}</p>
                    <p className="text-sm text-slate-500 mt-1">Recruiters & Partners</p>
                  </div>
                  <div className="p-4">
                    <p className="text-3xl sm:text-4xl font-extrabold text-bitblue-800">2 Campuses</p>
                    <p className="text-sm text-slate-500 mt-1">Main & Lalpur United</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Category Quick Cards */}
            <section className="py-16 px-4 container mx-auto max-w-6xl">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Explore by Category</h2>
                <p className="text-slate-600 mt-2">Find what matters to you instantly across academics, placements, and extracurriculars.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { id: 'events', title: 'College Fests & Events', icon: Calendar, count: '12 Active', desc: 'Pantheon, Bitotsav, cultural nights, and department fests.' },
                  { id: 'hackathons', title: 'Hackathons & Competitions', icon: Award, count: '8 Upcoming', desc: 'Coding contests, AI challenges, and ideathons with prizes.' },
                  { id: 'workshops', title: 'Workshops & Seminars', icon: BookOpen, count: '6 Scheduled', desc: 'Technical training, cloud sessions, and guest lectures.' },
                  { id: 'internships', title: 'Internship Opportunities', icon: Briefcase, count: '15 Openings', desc: 'Summer & winter internships from top tech & core companies.' },
                  { id: 'placements', title: 'Placement Updates', icon: Building2, count: '20+ Drives', desc: 'On-campus recruitment drives, eligibility, and schedules.' },
                  { id: 'announcements', title: 'Campus Notices', icon: Bell, count: 'Real-time', desc: 'Exam schedules, academic calendar updates, and circulars.' },
                ].map(cat => {
                  const Icon = cat.icon;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => { setSelectedCategory(cat.id); setActiveTab('opportunities'); }}
                      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-bitblue-300 transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-4">
                          <div className="w-12 h-12 bg-bitblue-50 text-bitblue-600 rounded-xl flex items-center justify-center group-hover:bg-bitblue-600 group-hover:text-white transition-colors">
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">{cat.count}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-bitblue-700 transition-colors">{cat.title}</h3>
                        <p className="text-sm text-slate-600 mt-2">{cat.desc}</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm font-semibold text-bitblue-600 mt-6 pt-4 border-t border-slate-100 group-hover:translate-x-1 transition-transform">
                        <span>Browse category</span>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Featured Opportunities Section */}
            <section className="bg-slate-100 py-16 px-4">
              <div className="container mx-auto max-w-6xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
                  <div>
                    <span className="text-bitblue-600 font-bold text-sm tracking-wider uppercase">Handpicked For You</span>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">Featured Campus Highlights</h2>
                  </div>
                  <button
                    onClick={() => { setSelectedCategory('all'); setActiveTab('opportunities'); }}
                    className="mt-4 md:mt-0 text-bitblue-600 font-semibold hover:text-bitblue-700 flex items-center gap-1"
                  >
                    View all opportunities ({MOCK_OPPORTUNITIES.length})
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MOCK_OPPORTUNITIES.filter(o => o.featured).slice(0, 6).map(opp => (
                    <div key={opp.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all">
                      <div className="p-6">
                        <div className="flex justify-between items-start gap-2 mb-3">
                          <span className="bg-bitblue-50 text-bitblue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                            {opp.category}
                          </span>
                          <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                            {opp.campus}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">{opp.title}</h3>
                        <p className="text-sm text-slate-600 line-clamp-3 mb-4">{opp.description}</p>

                        <div className="space-y-2 text-xs text-slate-500 pt-3 border-t border-slate-100">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-bitblue-600" />
                            <span>{opp.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-bitblue-600" />
                            <span>{opp.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs text-slate-500 font-medium">{opp.organizer}</span>
                        <button
                          onClick={() => setModalItem(opp)}
                          className="bg-bitblue-600 hover:bg-bitblue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'opportunities' && (
          <div className="container mx-auto max-w-6xl py-12 px-4">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Opportunities & Updates Hub</h2>
              <p className="text-slate-600 mt-1">Browse verified announcements, hackathons, fests, and placements for Main Campus and Lalpur Unit.</p>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 relative">
                  <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by title, organizer, or keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-bitblue-600"
                  />
                </div>
                <div>
                  <select
                    value={selectedCampus}
                    onChange={(e) => setSelectedCampus(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-bitblue-600 font-medium"
                  >
                    <option value="All">All Campuses (Main + Lalpur)</option>
                    <option value="Main Campus">BIT Mesra Main Campus</option>
                    <option value="Lalpur Unit">BIT Lalpur Unit</option>
                  </select>
                </div>
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-500 uppercase mr-2">Category:</span>
                {[
                  { id: 'all', label: 'All' },
                  { id: 'events', label: 'Events & Fests' },
                  { id: 'hackathons', label: 'Hackathons' },
                  { id: 'workshops', label: 'Workshops' },
                  { id: 'internships', label: 'Internships' },
                  { id: 'placements', label: 'Placements' },
                  { id: 'announcements', label: 'Announcements' },
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${selectedCategory === cat.id ? 'bg-bitblue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Opportunities Grid */}
            {filteredOpportunities.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <p className="text-lg font-semibold text-slate-700">No opportunities found matching your criteria.</p>
                <p className="text-sm text-slate-500 mt-1">Try adjusting your search filters or campus selection.</p>
                <button
                  onClick={() => { setSelectedCategory('all'); setSelectedCampus('All'); setSearchQuery(''); }}
                  className="mt-6 bg-bitblue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-bitblue-700 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredOpportunities.map(opp => (
                  <div key={opp.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all">
                    <div className="p-6">
                      <div className="flex justify-between items-start gap-2 mb-3">
                        <span className="bg-bitblue-50 text-bitblue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                          {opp.category}
                        </span>
                        <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                          {opp.campus}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">{opp.title}</h3>
                      <p className="text-sm text-slate-600 line-clamp-3 mb-4">{opp.description}</p>

                      <div className="space-y-2 text-xs text-slate-500 pt-3 border-t border-slate-100">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-bitblue-600" />
                          <span>{opp.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-bitblue-600" />
                          <span>{opp.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium truncate max-w-[150px]">{opp.organizer}</span>
                      <button
                        onClick={() => setModalItem(opp)}
                        className="bg-bitblue-600 hover:bg-bitblue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'teammates' && (
          <div className="container mx-auto max-w-6xl py-12 px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Cross-Campus Teammate Finder</h2>
                <p className="text-slate-600 mt-1">Connect students from Main Campus and Lalpur Unit for hackathons, projects, and study groups.</p>
              </div>
              <button
                onClick={() => alert("Post Teammate Request feature is opening in the upcoming sprint!")}
                className="bg-bitblue-600 hover:bg-bitblue-700 text-white font-semibold px-6 py-3 rounded-xl shadow-sm transition-all flex items-center gap-2"
              >
                <Users className="w-5 h-5" />
                Post Teammate Request
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: 'Aarav Sharma',
                  campus: 'Main Campus (CSE)',
                  lookingFor: 'Frontend & UI Dev',
                  project: 'Smart Campus AI Hackathon (CodeSync 2025)',
                  skills: ['React', 'Tailwind', 'Python', 'FastAPI'],
                  contact: 'aarav.bit@gmail.com'
                },
                {
                  name: 'Priya Kumari',
                  campus: 'BIT Lalpur Unit (MCA)',
                  lookingFor: 'Backend Developer & DB Specialist',
                  project: 'Fintech Ideathon 2025',
                  skills: ['Node.js', 'PostgreSQL', 'Express', 'Docker'],
                  contact: 'priya.lalpur@gmail.com'
                },
                {
                  name: 'Rohan Verma',
                  campus: 'Main Campus (ECE)',
                  lookingFor: 'Embedded / IoT Enthusiast',
                  project: 'Pantheon Robotics Challenge',
                  skills: ['C++', 'Arduino', 'ROS', 'Python'],
                  contact: 'rohan.ece@gmail.com'
                }
              ].map((member, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                        <span className="text-xs font-semibold text-bitblue-600 bg-bitblue-50 px-2.5 py-0.5 rounded-full inline-block mt-1">{member.campus}</span>
                      </div>
                    </div>
                    <div className="space-y-2 my-4 text-sm">
                      <p className="text-slate-700"><strong className="text-slate-900">Looking for:</strong> {member.lookingFor}</p>
                      <p className="text-slate-700"><strong className="text-slate-900">Project:</strong> {member.project}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {member.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-md font-medium">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={`mailto:${member.contact}`}
                    className="w-full bg-slate-900 hover:bg-bitblue-800 text-white text-center py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Connect via Email
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="container mx-auto max-w-4xl py-12 px-4 space-y-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-bitblue-600 rounded-2xl flex items-center justify-center text-white shadow-md">
                  <Building2 className="w-9 h-9" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">About BITSynC</h2>
                  <p className="text-slate-600 text-sm">Connecting BIT Mesra Main Campus & Lalpur Extension Unit</p>
                </div>
              </div>

              <div className="prose text-slate-600 space-y-4">
                <p>
                  <strong>BITSynC</strong> is built by students, for students, to bridge the information gap between the BIT Mesra Main Campus and the Lalpur Extension Unit. Often, students at Lalpur miss out on key hackathons, main campus fests, or recruitment drives due to fragmented communication channels.
                </p>
                <p>
                  Our platform centralizes verified updates, placement notices, hackathon announcements, and provides a cross-campus team formation directory so every BITian can collaborate seamlessly regardless of physical location.
                </p>

                <h3 className="text-lg font-bold text-slate-900 pt-4">Key Features</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Unified Campus Feed:</strong> Real-time verified updates from both Main Campus and Lalpur Unit.</li>
                  <li><strong>Categorized Opportunities:</strong> Instant filters for Fests, Hackathons, Workshops, Internships, and Placements.</li>
                  <li><strong>Cross-Campus Teammate Finder:</strong> Connect students across locations for collaborative projects and hackathons.</li>
                  <li><strong>Professional Blue-and-White UI:</strong> Inspired by BIT Mesra's official branding with a clean, modern aesthetic.</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Detail Modal */}
      {modalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setModalItem(null)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 p-2 rounded-lg bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="bg-bitblue-50 text-bitblue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                {modalItem.category}
              </span>
              <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                {modalItem.campus}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-3">{modalItem.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">{modalItem.description}</p>

            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Date / Schedule:</span>
                <span className="text-slate-900 font-semibold">{modalItem.date}</span>
              </div>
              {modalItem.deadline && (
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Deadline:</span>
                  <span className="text-red-600 font-semibold">{modalItem.deadline}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Location:</span>
                <span className="text-slate-900 font-semibold">{modalItem.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Organizer:</span>
                <span className="text-slate-900 font-semibold">{modalItem.organizer}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Eligibility:</span>
                <span className="text-slate-900 font-semibold">{modalItem.eligibility}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setModalItem(null)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => { alert(`Redirecting to registration portal for: ${modalItem.title}`); setModalItem(null); }}
                className="bg-bitblue-600 hover:bg-bitblue-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors shadow-sm flex items-center gap-2"
              >
                Apply / Register Now
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-bitblue-900 text-white mt-auto border-t border-bitblue-800">
        <div className="container mx-auto max-w-6xl py-12 px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-bitblue-600 rounded-xl flex items-center justify-center text-white">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight">BITSynC</span>
            </div>
            <p className="text-slate-300 text-sm max-w-md">
              Connecting BIT Mesra Main Campus and Lalpur Extension Unit students with verified opportunities, hackathons, placements, and collaborative projects.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-amber-400 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => setActiveTab('opportunities')} className="hover:text-white transition-colors">Opportunities Hub</button></li>
              <li><button onClick={() => setActiveTab('teammates')} className="hover:text-white transition-colors">Find Teammates</button></li>
              <li><button onClick={() => setActiveTab('about')} className="hover:text-white transition-colors">About Hub</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-amber-400 mb-4">Campuses</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>BIT Mesra Main Campus (Ranchi)</li>
              <li>BIT Lalpur Extension Unit (Ranchi)</li>
              <li>Central Placement Cell</li>
              <li>Student Technical Societies</li>
            </ul>
          </div>
        </div>
        <div className="bg-bitblue-950 py-6 border-t border-bitblue-800 text-center text-xs text-slate-400">
          <p>© {new Date().getFullYear()} BITSynC (BITBridge). Built with pride for BIT Mesra & Lalpur Students.</p>
        </div>
      </footer>
    </div>
  );
}
