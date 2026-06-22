import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Building2, Search, MapPin, Database, Filter, Briefcase, ChevronRight, CheckCircle2, UsersRound } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Landing() {
  const navigate = useNavigate();
  const [country, setCountry] = useState("");
  const [niche, setNiche] = useState("");
  const [leadCount, setLeadCount] = useState("100");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche || !country) return;
    
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      navigate('/processing');
    }, 400);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-slate-900">LeadFinder</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
            <div className="flex items-center gap-4 border-l border-slate-200 pl-8">
              <Link to="/login" className="text-slate-600 hover:text-slate-900 transition-colors">Log in</Link>
              <Button onClick={() => navigate('/register')}>Sign Up</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 md:pt-48 md:pb-32 bg-white relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 inset-x-0 h-full overflow-hidden pointer-events-none">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-30 bg-primary-100 rounded-full blur-3xl rounded-b-[100%]"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6">
              Find Qualified Leads <br/>
              <span className="text-primary-600">with AI</span>
            </h1>
            <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Generate targeted business leads in seconds with a simple 3-step form. No technical skills required.
            </p>
          </motion.div>

          {/* Lead Generation Form Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-200 p-6 md:p-8 text-left max-w-3xl mx-auto relative"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary-600" />
                    Target Country
                  </label>
                  <input 
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g. United States"
                    className="w-full h-14 px-4 text-lg bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 transition-all placeholder:text-slate-400 text-slate-900"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <Database className="w-4 h-4 text-primary-600" />
                    Business Niche
                  </label>
                  <input 
                    type="text"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    placeholder="e.g. Dentists"
                    className="w-full h-14 px-4 text-lg bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 transition-all placeholder:text-slate-400 text-slate-900"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <Filter className="w-4 h-4 text-primary-600" />
                    Number of Leads
                  </label>
                  <input 
                    type="number"
                    min="1"
                    max="10000"
                    value={leadCount}
                    onChange={(e) => setLeadCount(e.target.value)}
                    placeholder="e.g. 100"
                    className="w-full h-14 px-4 text-lg bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 transition-all placeholder:text-slate-400 text-slate-900"
                    required
                  />
                </div>
              </div>

              <div className="pt-2">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full text-lg h-14 rounded-xl shadow-lg shadow-primary-600/20"
                  disabled={isSubmitting || !niche}
                >
                  {isSubmitting ? "Initializing AI Engine..." : "Generate Leads"}
                  {!isSubmitting && <ChevronRight className="ml-2 w-5 h-5" />}
                </Button>
              </div>
            </form>
          </motion.div>

          {/* Social Proof */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-16 pt-10 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">1M+</div>
              <div className="text-sm text-slate-500 font-medium">Leads Generated</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">50K+</div>
              <div className="text-sm text-slate-500 font-medium">Businesses Found</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">98%</div>
              <div className="text-sm text-slate-500 font-medium">Satisfaction Rate</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything you need to scale</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our AI engine does the heavy lifting so you can focus on closing deals.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                <Search className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Smart Lead Discovery</h3>
              <p className="text-slate-600 leading-relaxed">
                Find highly targeted businesses by niche and location using our proprietary search algorithms.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                <Database className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Contact Extraction</h3>
              <p className="text-slate-600 leading-relaxed">
                Automatically extract verified emails, websites, phone numbers, and social profiles in seconds.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                <UsersRound className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Lead Management</h3>
              <p className="text-slate-600 leading-relaxed">
                Organize your prospects, assign lead scores, and export directly to CSV or your favorite CRM.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 px-6">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Building2 className="w-6 h-6 text-primary-600" />
              <span className="font-bold text-xl text-slate-900">LeadFinder</span>
            </div>
            <p className="text-slate-500 text-sm">© {new Date().getFullYear()} LeadFinder SaaS. All rights reserved.</p>
         </div>
      </footer>
    </div>
  );
}
