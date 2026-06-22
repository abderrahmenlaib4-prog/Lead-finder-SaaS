import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Database, Filter, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function SearchLeads() {
  const navigate = useNavigate();
  const [country, setCountry] = useState("");
  const [niche, setNiche] = useState("");
  const [leadCount, setLeadCount] = useState("100");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche || !country) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      navigate('/processing');
    }, 400);
  };

  return (
    <div className="p-6 md:p-8 max-w-[1600px] mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Search Leads</h1>
        <p className="text-slate-500 mt-1">Enter your target criteria and let AI find the perfect leads for your business.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-10 max-w-4xl">
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary-600" />
                Target Country
              </label>
              <input 
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="e.g. United States"
                className="w-full h-14 px-4 text-lg bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-100 transition-all placeholder:text-slate-400 text-slate-900"
                required
              />
              <p className="text-sm text-slate-500">Enter the country or specific region to target.</p>
            </div>
            
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Database className="w-5 h-5 text-primary-600" />
                Business Niche
              </label>
              <input 
                type="text"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="e.g. Dentists"
                className="w-full h-14 px-4 text-lg bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-100 transition-all placeholder:text-slate-400 text-slate-900"
                required
              />
              <p className="text-sm text-slate-500">Specify the industry or specific business type.</p>
            </div>
          </div>

          <div className="space-y-3 max-w-sm">
            <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Filter className="w-5 h-5 text-primary-600" />
              Number of Leads
            </label>
            <input 
              type="number"
              min="1"
              max="10000"
              value={leadCount}
              onChange={(e) => setLeadCount(e.target.value)}
              placeholder="e.g. 100"
              className="w-full h-14 px-4 text-lg bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-100 transition-all placeholder:text-slate-400 text-slate-900"
              required
            />
          </div>

          <div className="pt-4 border-t border-slate-100 text-right md:text-left">
            <Button 
              type="submit" 
              className="w-full md:w-auto px-10 text-lg h-14 rounded-xl shadow-lg shadow-primary-600/20 hover:shadow-primary-600/30 transition-all"
              disabled={isSubmitting || !niche || !country}
            >
              {isSubmitting ? "Initializing Search..." : "Generate Leads"}
              {!isSubmitting && <ChevronRight className="ml-2 w-5 h-5" />}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
