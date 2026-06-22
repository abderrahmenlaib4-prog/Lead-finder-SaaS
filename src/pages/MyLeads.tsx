import { Download, Eye, MoreHorizontal, Search, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const MOCK_SEARCHES = [
  { id: 1, name: "Dentists in NY", location: "New York, USA", niche: "Dentist", count: 100, date: "2023-10-24", status: "Completed" },
  { id: 2, name: "Real Estate in CA", location: "California, USA", niche: "Real Estate", count: 250, date: "2023-10-23", status: "Completed" },
  { id: 3, name: "Gyms in Texas", location: "Texas, USA", niche: "Fitness", count: 50, date: "2023-10-22", status: "Completed" },
  { id: 4, name: "Lawyers in London", location: "London, UK", niche: "Legal", count: 500, date: "2023-10-20", status: "Completed" },
  { id: 5, name: "Tech Startups SF", location: "San Francisco, USA", niche: "Technology", count: 1000, date: "2023-10-18", status: "Processing" },
];

export function MyLeads() {
  return (
    <div className="p-6 md:p-8 max-w-[1600px] mx-auto h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Leads</h1>
          <p className="text-slate-500 mt-1">Manage your saved searches and extracted lists.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search saved lists..." 
            className="w-full sm:w-64 h-10 pl-10 pr-4 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex-1 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-medium">Search Name</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium hidden md:table-cell">Location / Niche</th>
                <th className="px-6 py-4 font-medium">Leads</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_SEARCHES.map((search) => (
                <tr key={search.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{search.name}</td>
                  <td className="px-6 py-4 text-slate-600">{search.date}</td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <div className="text-slate-900">{search.location}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{search.niche}</div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900">{search.count}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 text-xs font-medium rounded-full",
                      search.status === "Completed" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                    )}>
                      {search.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-900">
                         <Eye className="w-4 h-4" />
                       </Button>
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-primary-600">
                         <Download className="w-4 h-4" />
                       </Button>
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-red-600">
                         <Trash2 className="w-4 h-4" />
                       </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
