import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Download, ChevronRight, X, ExternalLink, Mail, Phone, MapPin, Star, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Mock Data
const MOCK_LEADS = Array.from({ length: 15 }).map((_, i) => ({
  id: i,
  name: `Dental Care Group ${i + 1}`,
  category: "Dentist",
  website: `dentalcare${i + 1}.com`,
  email: `hello@dentalcare${i + 1}.com`,
  phone: `+1 (555) 010-${(i + 1).toString().padStart(2, '0')}`,
  location: "New York, USA",
  rating: (Math.random() * (5 - 3) + 3).toFixed(1),
  score: Math.floor(Math.random() * (99 - 70) + 70),
  status: Math.random() > 0.3 ? "Verified" : "Unverified"
}));

export function Results() {
  const [selectedLead, setSelectedLead] = useState<typeof MOCK_LEADS[0] | null>(null);

  return (
    <div className="p-6 md:p-8 max-w-[1600px] mx-auto h-full flex flex-col relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Search Results</h1>
          <p className="text-slate-500 mt-1">Found 100 Dentists in United States</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" /> Filter
          </Button>
          <Button className="gap-2">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-medium">Business Name</th>
                <th className="px-6 py-4 font-medium hidden md:table-cell">Location</th>
                <th className="px-6 py-4 font-medium hidden sm:table-cell">Contact</th>
                <th className="px-6 py-4 font-medium">Lead Score</th>
                <th className="px-6 py-4 font-medium hidden lg:table-cell">Status</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_LEADS.map((lead) => (
                <tr 
                  key={lead.id} 
                  className={cn(
                    "hover:bg-slate-50 transition-colors cursor-pointer",
                    selectedLead?.id === lead.id && "bg-slate-50"
                  )}
                  onClick={() => setSelectedLead(lead)}
                >
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{lead.name}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{lead.category}</div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell text-slate-600">
                    {lead.location}
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <div className="text-slate-900">{lead.email}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{lead.phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-slate-100 rounded-full h-1.5 max-w-[60px]">
                        <div 
                          className={cn(
                            "h-full rounded-full",
                            lead.score > 85 ? "bg-green-500" : lead.score > 75 ? "bg-yellow-500" : "bg-orange-500"
                          )} 
                          style={{ width: `${lead.score}%` }}
                        ></div>
                      </div>
                      <span className="font-medium">{lead.score}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <span className={cn(
                      "px-2.5 py-1 text-xs font-medium rounded-full",
                      lead.status === "Verified" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"
                    )}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="h-8">View <ChevronRight className="w-4 h-4 ml-1" /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-sm text-slate-600">
          <span>Showing 1 to 15 of 100 entries</span>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </div>

      {/* Drawer */}
      <AnimatePresence>
        {selectedLead && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setSelectedLead(null)}
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl border-l border-slate-200 z-50 flex flex-col"
            >
              <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <h3 className="font-bold text-lg text-slate-900">Lead Details</h3>
                <Button variant="ghost" size="icon" onClick={() => setSelectedLead(null)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">{selectedLead.name}</h2>
                      <span className="text-sm font-medium text-slate-500">{selectedLead.category}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="text-xs text-slate-500 mb-1">Lead Score</div>
                    <div className="text-2xl font-bold text-green-600">{selectedLead.score}/100</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="text-xs text-slate-500 mb-1">Rating</div>
                    <div className="text-2xl font-bold text-slate-900 flex items-center gap-1">
                      {selectedLead.rating} <Star className="w-4 h-4 fill-yellow-400 text-yellow-500" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-slate-900">Contact Information</h4>
                  <div className="space-y-3">
                    <div className="flex flex-col gap-1 p-3 bg-white border border-slate-200 rounded-lg hover:border-primary-300 transition-colors">
                      <div className="text-xs font-medium text-slate-500 flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Email</div>
                      <div className="text-slate-900">{selectedLead.email}</div>
                    </div>
                    <div className="flex flex-col gap-1 p-3 bg-white border border-slate-200 rounded-lg hover:border-primary-300 transition-colors">
                      <div className="text-xs font-medium text-slate-500 flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> Phone</div>
                      <div className="text-slate-900">{selectedLead.phone}</div>
                    </div>
                    <div className="flex flex-col gap-1 p-3 bg-white border border-slate-200 rounded-lg hover:border-primary-300 transition-colors">
                      <div className="text-xs font-medium text-slate-500 flex items-center gap-2"><ExternalLink className="w-3.5 h-3.5" /> Website</div>
                      <a href={`https://${selectedLead.website}`} target="_blank" rel="noreferrer" className="text-primary-600 hover:underline">{selectedLead.website}</a>
                    </div>
                    <div className="flex flex-col gap-1 p-3 bg-white border border-slate-200 rounded-lg hover:border-primary-300 transition-colors">
                      <div className="text-xs font-medium text-slate-500 flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> Location</div>
                      <div className="text-slate-900">{selectedLead.location}</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-900">AI Summary</h4>
                  <div className="bg-primary-50 text-primary-900 p-4 rounded-xl border border-primary-100 text-sm leading-relaxed">
                    Based on available data, this business has a strong online presence and positive reviews. High probability of responsiveness to marketing agency outreach.
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-slate-200 bg-white shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
                <Button className="w-full h-12 text-base">Save Lead to List</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
