import { Button } from '@/components/ui/button';

export function Settings() {
  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account preferences and integrations.</p>
      </div>

      <div className="space-y-8">
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Profile Information</h2>
          <div className="space-y-4 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input type="text" defaultValue="Alex Leadman" className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input type="email" defaultValue="alex@leadfinder.app" className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent" />
            </div>
            <Button>Save Changes</Button>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">API Keys</h2>
          <p className="text-sm text-slate-500 mb-4">Use these keys to access LeadFinder API directly.</p>
          <div className="space-y-4 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Production Key</label>
              <div className="flex gap-2">
                <input type="password" readOnly defaultValue="sk_live_1234567890" className="w-full h-10 px-3 bg-slate-50 rounded-lg border border-slate-200 focus:outline-none" />
                <Button variant="outline">Copy</Button>
              </div>
            </div>
            <Button variant="secondary">Generate New Key</Button>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Webhooks</h2>
          <p className="text-sm text-slate-500 mb-4">Receive real-time updates when lead searches complete.</p>
          <div className="space-y-4 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Endpoint URL</label>
              <input type="url" placeholder="https://your-server.com/webhook" className="w-full h-10 px-3 rounded-lg border border-slate-200 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent" />
            </div>
            <Button>Save Webhook</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
