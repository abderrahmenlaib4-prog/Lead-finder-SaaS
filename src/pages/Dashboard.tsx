import { Users, Search, Mail, Phone, Download } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

const mockChartData = [
  { name: 'Mon', leads: 400 },
  { name: 'Tue', leads: 600 },
  { name: 'Wed', leads: 550 },
  { name: 'Thu', leads: 900 },
  { name: 'Fri', leads: 850 },
  { name: 'Sat', leads: 1200 },
  { name: 'Sun', leads: 1500 },
];

export function Dashboard() {
  return (
    <div className="p-6 md:p-8 max-w-[1600px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">Welcome back, Alex. Here's your lead generation overview.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
               <Search className="w-5 h-5 text-primary-600" />
             </div>
          </div>
          <div className="text-slate-500 text-sm font-medium mb-1">Total Searches</div>
          <div className="text-3xl font-bold text-slate-900">124</div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
               <Users className="w-5 h-5 text-primary-600" />
             </div>
          </div>
          <div className="text-slate-500 text-sm font-medium mb-1">Total Leads Generated</div>
          <div className="text-3xl font-bold text-slate-900">4,592</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
               <Mail className="w-5 h-5 text-primary-600" />
             </div>
          </div>
          <div className="text-slate-500 text-sm font-medium mb-1">Emails Found</div>
          <div className="text-3xl font-bold text-slate-900">3,850</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
               <Phone className="w-5 h-5 text-primary-600" />
             </div>
          </div>
          <div className="text-slate-500 text-sm font-medium mb-1">Phone Numbers</div>
          <div className="text-3xl font-bold text-slate-900">2,104</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">Leads Generated (Last 7 Days)</h2>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="leads" stroke="#16a34a" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Searches */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
           <h2 className="text-lg font-bold text-slate-900 mb-6">Recent Searches</h2>
           <div className="space-y-4">
             {[
               { name: "Dentists in NY", leads: 100, time: "2h ago" },
               { name: "Real Estate in CA", leads: 250, time: "5h ago" },
               { name: "Gyms in Texas", leads: 50, time: "1d ago" },
               { name: "Lawyers in London", leads: 500, time: "2d ago" },
             ].map((search, i) => (
               <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                 <div>
                   <div className="font-medium text-slate-900 text-sm">{search.name}</div>
                   <div className="text-slate-500 text-xs mt-0.5">{search.time}</div>
                 </div>
                 <div className="text-right">
                   <div className="font-bold text-primary-600 text-sm">+{search.leads}</div>
                   <div className="text-slate-500 text-xs mt-0.5">Leads</div>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
