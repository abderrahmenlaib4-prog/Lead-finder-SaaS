import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Billing() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto text-center md:text-left">
      <div className="mb-12 md:text-center">
        <h1 className="text-3xl font-bold text-slate-900">Plans & Billing</h1>
        <p className="text-slate-500 mt-2 text-lg">Choose the right plan to scale your lead generation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Starter Plan */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col text-left">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Starter</h3>
          <p className="text-slate-500 text-sm mb-6 h-10">Perfect for small teams getting started.</p>
          <div className="mb-8">
            <span className="text-4xl font-bold text-slate-900">$49</span>
            <span className="text-slate-500">/mo</span>
          </div>
          <Button variant="outline" className="w-full mb-8 h-12">Current Plan</Button>
          <div className="space-y-4 flex-1">
            {['1,000 Leads / month', 'Basic Filtering', 'CSV Export', 'Standard Support'].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0" />
                <span className="text-slate-600 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pro Plan */}
        <div className="bg-white p-8 rounded-3xl border-2 border-primary-600 shadow-xl shadow-primary-600/10 flex flex-col relative text-left transform md:-translate-y-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
            Most Popular
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Pro</h3>
          <p className="text-slate-500 text-sm mb-6 h-10">For growing agencies and sales teams.</p>
          <div className="mb-8">
            <span className="text-4xl font-bold text-slate-900">$99</span>
            <span className="text-slate-500">/mo</span>
          </div>
          <Button className="w-full mb-8 h-12 text-base">Upgrade to Pro</Button>
          <div className="space-y-4 flex-1">
            {[
              '5,000 Leads / month',
              'Advanced AI Filtering',
              'Excel & JSON Export',
              'CRM Integrations',
              'Priority Support'
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0" />
                <span className="text-slate-600 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Agency Plan */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col text-left">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Agency</h3>
          <p className="text-slate-500 text-sm mb-6 h-10">Unlimited scale for large organizations.</p>
          <div className="mb-8">
            <span className="text-4xl font-bold text-slate-900">$299</span>
            <span className="text-slate-500">/mo</span>
          </div>
          <Button variant="outline" className="w-full mb-8 h-12 hover:bg-slate-50">Contact Sales</Button>
          <div className="space-y-4 flex-1">
             {[
               'Unlimited Leads',
               'Custom Scraping Rules',
               'API Access',
               'Webhooks',
               'Dedicated Account Manager'
             ].map((feature, i) => (
               <div key={i} className="flex items-center gap-3">
                 <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0" />
                 <span className="text-slate-600 font-medium">{feature}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
