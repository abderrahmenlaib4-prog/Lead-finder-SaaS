import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Exports() {
  return (
    <div className="p-6 md:p-8 max-w-[1600px] mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Exports</h1>
        <p className="text-slate-500 mt-1">Download history of your generated lead lists.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex-1 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-medium">Export Name</th>
                <th className="px-6 py-4 font-medium">Format</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Leads</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: "Dentists_NY_Full", format: "CSV", date: "2023-10-24", leads: 100 },
                { name: "RealEstate_CA_Emails", format: "Excel", date: "2023-10-22", leads: 250 },
                { name: "Gyms_TX", format: "JSON", date: "2023-10-15", leads: 50 },
              ].map((exp, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{exp.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 text-slate-700">
                      .{exp.format}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{exp.date}</td>
                  <td className="px-6 py-4 font-medium text-slate-900">{exp.leads}</td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="outline" size="sm" className="gap-2">
                       <Download className="w-3.5 h-3.5" /> Download
                    </Button>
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
