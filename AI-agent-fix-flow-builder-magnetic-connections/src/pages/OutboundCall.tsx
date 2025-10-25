import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader } from '../components/ui/Card';

// Call logs removed; keeping campaign-focused page

interface Campaign {
  id: number;
  name: string;
  phoneNumber: string;
  assistant?: string;
  csvUploaded?: boolean;
  schedule?: {
    when: 'now' | 'schedule';
    date?: string;
    time?: string;
    timezone?: string;
  };
}

export function OutboundCall() {
  // Manual call state removed (page focuses on campaigns)

  // Campaign UI state
  const [showCampaignForm, setShowCampaignForm] = useState(false);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [campaignName, setCampaignName] = useState('');
  const [campaignPhone, setCampaignPhone] = useState('');
  const [assistant, setAssistant] = useState('');
  const [sendOption, setSendOption] = useState<'now' | 'schedule'>('now');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [scheduleTimezone, setScheduleTimezone] = useState('Asia/Calcutta (GMT+5:30)');

  // Secondary/consult state kept minimal (unused for campaign UI) - prefixed to avoid lint warnings
  const [_showConsult, _setShowConsult] = useState(false);
  const [_selectedAgent, _setSelectedAgent] = useState('');
  const [_secondaryCalling, _setSecondaryCalling] = useState(false);
  const [_secondaryStatus, _setSecondaryStatus] = useState<'idle'|'dialing'|'in-progress'|'merged'|'failed'>('idle');

  

  // Manual call handlers removed

  

  // Campaign handlers
  const openCreateCampaign = () => setShowCampaignForm(true);

  const launchCampaign = () => {
    if (!campaignName) return;
    const newCampaign: Campaign = {
      id: Date.now(),
      name: campaignName,
      phoneNumber: campaignPhone,
      assistant,
      csvUploaded: false,
      schedule: sendOption === 'now' ? { when: 'now' } : { when: 'schedule', date: scheduleDate || undefined, time: scheduleTime || undefined, timezone: scheduleTimezone || undefined },
    };
    setCampaigns([newCampaign, ...campaigns]);
    setCampaignName('');
    setCampaignPhone('');
    setAssistant('');
    setShowCampaignForm(false);
  };

  // Small helper to render the initial campaign landing
  const CampaignLanding = () => (
    <div className="min-h-[56vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-xl font-semibold text-gray-900 mb-2">No campaigns yet</h1>
      <p className="text-gray-500 mb-6 max-w-xl">Create your first campaign to start reaching out to customers</p>
      <Button variant="primary" size="md" onClick={openCreateCampaign}>
        + Create Campaign
      </Button>
    </div>
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-indigo-700">Outbound</h1>

      {/* If user opened the campaign form show it */}
      {showCampaignForm ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border border-gray-100 bg-white">
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">New campaign</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowCampaignForm(false)}>Back</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-gray-700">
                <label className="block text-sm font-medium text-gray-700">Campaign Name</label>
                <input className="w-full border border-gray-200 bg-white rounded px-3 py-2 text-gray-900" value={campaignName} onChange={e => setCampaignName(e.target.value)} placeholder="Campaign Name" />

                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                <select className="w-full border border-gray-200 bg-white rounded px-3 py-2 text-gray-900" value={campaignPhone} onChange={e => setCampaignPhone(e.target.value)}>
                  <option value="">Select</option>
                  <option value="+15550001234">+1 555 000 1234</option>
                  <option value="+15550005678">+1 555 000 5678</option>
                </select>

                <label className="block text-sm font-medium text-gray-700">Assistant</label>
                <select className="w-full border border-gray-200 bg-white rounded px-3 py-2 text-gray-900" value={assistant} onChange={e => setAssistant(e.target.value)}>
                  <option value="">Select</option>
                  <option value="ai-1">Assistant A</option>
                  <option value="ai-2">Assistant B</option>
                </select>

                <label className="block text-sm font-medium text-gray-700">Upload CSV</label>
                <div className="border-2 border-dashed border-gray-200 rounded p-6 text-center text-gray-500">Drag and drop CSV or click to upload (mock)</div>

                {/* Send now / schedule */}
                <div className="mt-4">
                  <label className="block text-sm font-medium mb-2 text-gray-700">Choose when to send</label>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setSendOption('now')} className={`px-4 py-2 rounded-md font-medium ${sendOption === 'now' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'border border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                      Send Now
                    </button>
                    <button type="button" onClick={() => setSendOption('schedule')} className={`px-4 py-2 rounded-md font-medium ${sendOption === 'schedule' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'border border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                      Schedule for later
                    </button>
                  </div>

                  {sendOption === 'schedule' && (
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
                      <div>
                        <label className="block text-xs text-gray-500">Date</label>
                        <input type="date" className="w-full border border-gray-200 rounded px-3 py-2" value={scheduleDate} onChange={e => setScheduleDate(e.target.value)} />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500">Time</label>
                        <input type="time" className="w-full border border-gray-200 rounded px-3 py-2" value={scheduleTime} onChange={e => setScheduleTime(e.target.value)} />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500">Timezone</label>
                        <select className="w-full border border-gray-200 rounded px-3 py-2" value={scheduleTimezone} onChange={e => setScheduleTimezone(e.target.value)}>
                          <option>Asia/Calcutta (GMT+5:30)</option>
                          <option>UTC</option>
                          <option>America/New_York (GMT-4)</option>
                          <option>Europe/London (GMT+1)</option>
                        </select>
                      </div>
                    </div>
                  )}

                <div className="flex items-center gap-3 mt-4">
                  <Button variant="primary" onClick={launchCampaign}>Launch campaign</Button>
                  <Button variant="outline" onClick={() => setShowCampaignForm(false)}>Cancel</Button>
                </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preview / Campaign details column removed per design - campaigns focus only */}
        </div>
      ) : (
        // Default landing + manual call UI below
        <>
          <div className="rounded-xl p-8 mb-6">
            <div className="bg-white border border-gray-100 rounded-lg p-6">
              <CampaignLanding />
            </div>
          </div>

          {/* Manual call UI removed — page focuses on campaigns */}
        </>
      )}
    </div>
  );
}
