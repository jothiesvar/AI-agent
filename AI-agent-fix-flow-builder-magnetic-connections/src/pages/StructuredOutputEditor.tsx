import { useState, useRef, useEffect, FormEvent } from 'react';
import { Button } from '../components/ui/Button';
import { Drawer } from '../components/ui/Drawer';

export default function StructuredOutputEditor() {
  const [showCreate, setShowCreate] = useState(false);
  const [panelWidth, setPanelWidth] = useState<number>(900);
  const resizingRef = useRef(false);
  const startXRef = useRef(0);
  const startWidthRef = useRef(0);
  const MIN_WIDTH = 380;
  const MAX_WIDTH = 1200;
  const templates = [
    { title: 'Call Summary', desc: 'Generate a concise 2-3 sentence summary of the call', badge: 'string', color: 'green' },
    { title: 'Success Evaluation - Pass/Fail', desc: 'Simple binary evaluation of call success', badge: 'boolean', color: 'blue' },
    { title: 'Success Evaluation - Numeric Scale', desc: 'Rate call success on a scale of 1-10', badge: 'number', color: 'orange' },
    { title: 'Success Evaluation - Descriptive', desc: 'Qualitative assessment of call performance', badge: 'string', color: 'green' },
    { title: 'Appointment Booked', desc: 'Tracks if a customer booked an appointment', badge: 'boolean', color: 'blue' },
    { title: 'Appointment Cancelled', desc: 'Track when appointments are cancelled by the customer', badge: 'boolean', color: 'blue' },
    { title: 'Appointment Rescheduled', desc: 'Track when appointments are moved to a different time', badge: 'boolean', color: 'blue' },
    { title: 'Booking Status', desc: 'Current status of the booking attempt', badge: 'string', color: 'green' },
    { title: 'Appointment Date', desc: 'Capture the scheduled appointment date', badge: 'string', color: 'green' },
    { title: 'Appointment Time', desc: 'Capture the scheduled appointment time', badge: 'string', color: 'green' },
    { title: 'Booking Details', desc: 'Capture complete booking information in structured format', badge: 'object', color: 'cyan' },
    { title: 'CSAT', desc: 'Numerical rating of customer satisfaction', badge: 'number', color: 'orange' },
    { title: 'Customer Sentiment', desc: 'Overall emotional tone of the customer during the call', badge: 'string', color: 'green' },
    { title: 'NPS Score', desc: 'Net Promoter Score - likelihood to recommend', badge: 'integer', color: 'amber' },
    { title: 'Customer Feedback', desc: 'Whether customer gave specific feedback or suggestions', badge: 'boolean', color: 'blue' },
    { title: 'Feedback Summary', desc: 'Detailed customer feedback and suggestions', badge: 'string', color: 'green' },
    { title: 'Sale Completed', desc: 'Track when a sale is successfully closed', badge: 'boolean', color: 'blue' },
    { title: 'Lead Qualified', desc: 'Whether the prospect meets qualification criteria', badge: 'boolean', color: 'blue' },
    { title: 'Product Interest Level', desc: 'Level of interest shown in products or services', badge: 'string', color: 'green' },
    { title: 'Products Discussed', desc: 'List of products or services discussed during the call', badge: 'array', color: 'purple' },
    { title: 'Discount Requested', desc: 'Whether customer requested pricing discounts', badge: 'boolean', color: 'blue' },
    { title: 'Issue Resolved', desc: 'Whether the customer\'s issue was resolved during the call', badge: 'boolean', color: 'blue' },
    { title: 'Issue Severity', desc: 'Priority level of the customer\'s issue', badge: 'string', color: 'green' },
    { title: 'Issue Type', desc: 'Category of the support issue', badge: 'string', color: 'green' },
    { title: 'Escalation Required', desc: 'Whether the issue needs escalation to higher support tier', badge: 'boolean', color: 'blue' },
    { title: 'Customer Frustrated', desc: 'Whether the customer expressed frustration', badge: 'boolean', color: 'blue' },
    { title: 'Troubleshooting Steps Taken', desc: 'Number of troubleshooting steps attempted', badge: 'integer', color: 'amber' },
    { title: 'Call Recording Quality', desc: 'Quality of the call recording for review purposes', badge: 'string', color: 'green' },
    { title: 'Quality Score', desc: 'Overall quality assessment score', badge: 'number', color: 'orange' },
    { title: 'Supervisor Review Needed', desc: 'Whether the call requires supervisor review', badge: 'boolean', color: 'blue' },
    { title: 'Appropriate Greeting', desc: 'Whether the agent used the proper greeting', badge: 'boolean', color: 'blue' },
    { title: 'Excessive Hold Time', desc: 'Whether customer was placed on hold for too long', badge: 'boolean', color: 'blue' },
    { title: 'Lead Status', desc: 'Current qualification status of the sales lead', badge: 'string', color: 'green' },
    { title: 'Would Recommend', desc: 'Whether the customer would recommend your service', badge: 'boolean', color: 'blue' },
    { title: 'Upsell Opportunity Identified', desc: 'Whether additional sales opportunities were discovered', badge: 'boolean', color: 'blue' },
    { title: 'Revenue Amount', desc: 'Dollar amount of revenue generated from the call', badge: 'number', color: 'orange' },
    { title: 'Compliance Verified', desc: 'Whether all compliance requirements were met', badge: 'boolean', color: 'blue' },
    { title: 'Call Recording Quality (alt)', desc: 'Alternate call recording quality metric', badge: 'string', color: 'green' }
  ];
  const [selectedTemplate, setSelectedTemplate] = useState(null as null | { title: string; desc: string; badge: string; color?: string });

  function openTemplate(t: { title: string; desc: string; badge: string; color?: string }) {
    setSelectedTemplate(t);
    setShowCreate(true);
  }

  function handleClose() {
    setShowCreate(false);
    setSelectedTemplate(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: persist the structured output. For now just log and close.
    console.log('Saving structured output for template:', selectedTemplate);
    setShowCreate(false);
    setSelectedTemplate(null);
  }

  function onMouseMove(e: MouseEvent) {
    if (!resizingRef.current) return;
    const dx = startXRef.current - e.clientX;
    let newWidth = startWidthRef.current + dx;
    newWidth = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, newWidth));
    setPanelWidth(newWidth);
  }

  function stopResizing() {
    resizingRef.current = false;
    document.body.style.cursor = '';
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', stopResizing);
  }

  function startResizing(e: React.MouseEvent) {
    // start drag
    e.preventDefault();
    resizingRef.current = true;
    startXRef.current = e.clientX;
    startWidthRef.current = panelWidth;
    document.body.style.cursor = 'col-resize';
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', stopResizing);
  }

  useEffect(() => {
    return () => {
      // cleanup listeners if component unmounts while resizing
      stopResizing();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="border-b border-neutral-200 px-6 py-3 bg-white">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256" className="text-gray-600"><path d="M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z"/></svg>
            <h1 className="text-lg font-semibold text-gray-800">Structured Outputs</h1>
          </div>

          <div>
            <Button
              onClick={() => setShowCreate(true)}
              variant="primary"
              size="md"
              icon={<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256"><path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z"/></svg>}
            >
              Create Structured Output
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-6 py-12">
        {!showCreate ? (
          <div className="flex h-[60vh] items-center justify-center">
            <div className="w-full max-w-2xl text-center">
              <div className="mb-6 flex items-center justify-center rounded-lg bg-gray-50 p-4 w-16 h-16 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256" className="text-gray-500"><path d="M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z"/></svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-800">No Structured Outputs yet</h2>
              <p className="mt-2 text-sm text-gray-600">Create your first structured output to start capturing model results</p>

              <div className="mt-6">
                <Button onClick={() => setShowCreate(true)} size="md" className="w-full max-w-xs mx-auto" icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z"/></svg>}>Create Structured Output</Button>
              </div>
            </div>
          </div>
        ) : null}
        {/* Drawer slide-in panel for create form */}
  <Drawer open={showCreate} onClose={() => setShowCreate(false)} width={`${panelWidth}px`}>
          {/* Panel wrapper — content lives inside the Drawer panel (Drawer already positions it) */}
          <div className={"relative h-full border border-border bg-white dark:bg-background rounded-lg shadow-lg flex flex-col overflow-hidden"}>
            <div className="group">
              <div onMouseDown={startResizing} className="absolute left-0 top-0 z-20 h-full w-2 cursor-col-resize" />
              <div className="pointer-events-none absolute left-0 top-1/2 z-30 -translate-y-1/2 h-16 w-1 rounded-r-md bg-border transition-colors ml-0.5 flex items-center justify-center">
                <div className="flex flex-col gap-1">
                  <div className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                  <div className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                  <div className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                </div>
              </div>
            </div>

              <div className="z-20 flex-shrink-0 border-b border-border/50 bg-white px-6 py-4 dark:bg-background">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-2">
                    <div className="flex h-7 flex-shrink-0 items-center rounded-md text-2xl text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256" className="text-text">
                        <path d="M40.14,46.88A12,12,0,0,0,36,56V224a12,12,0,0,0,24,0V181.72c22.84-17.12,42.1-9.12,70.68,5,16.23,8,34.74,17.2,54.8,17.2,14.72,0,30.28-4.94,46.38-18.88A12,12,0,0,0,236,176V56a12,12,0,0,0-19.86-9.07c-24.71,21.41-44.53,13.31-74.82-1.68C113.19,31.27,78.17,13.94,40.14,46.88ZM212,170.26c-22.84,17.13-42.1,9.11-70.68-5C118.16,153.76,90.33,140,60,153.87V61.69c22.84-17.12,42.1-9.12,70.68,5,16.23,8,34.74,17.2,54.8,17.2A63,63,0,0,0,212,78.08" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <h2 className="whitespace-nowrap text-lg font-semibold text-text">{selectedTemplate ? selectedTemplate.title : 'Create Structured Output'}</h2>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {selectedTemplate ? (
                      <>
                        <button onClick={() => setSelectedTemplate(null)} className="inline-flex items-center gap-2 rounded-lg border border-border/50 px-3 py-2 text-sm text-text/70 hover:text-text"> 
                          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="mr-1.5 h-4 w-4"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path></svg>
                          Back to templates
                        </button>
                        <button onClick={handleClose} className="text-text transition-colors hover:text-text/80" aria-label="Close panel">
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"></path></svg>
                        </button>
                      </>
                    ) : (
                      <button onClick={handleClose} className="text-text transition-colors hover:text-text/80" aria-label="Close panel">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"></path></svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
                <div className="flex h-full flex-col">
                  {!selectedTemplate ? (
                    <>
                      <div>
                        <div
                          onClick={() => openTemplate({ title: 'Create from Scratch', desc: '', badge: '', color: 'gray' })}
                          className="rounded-xl border-border bg-card text-card-foreground shadow mb-6 cursor-pointer border-2 border-dashed p-6 transition-colors hover:border-primary/50 hover:bg-accent/50"
                        >
                          <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 text-primary"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"></path></svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="font-medium">Create from Scratch</h3>
                              <p className="text-sm text-muted-foreground">Build a completely custom structured output with your own schema</p>
                            </div>
                          </div>
                        </div>

                        <p className="mb-4 text-sm text-muted-foreground">Or choose from our pre-built structured output templates</p>

                        <div className="relative mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path></svg>
                          <input placeholder="Search templates by name or description..." className="flex h-9 w-full rounded-md text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground outline-none focus-visible:ring-1 ring-ring disabled:cursor-not-allowed disabled:opacity-50 shadow-sm shadow-black/10 transition-all duration-150 ease-in-out border bg-transparent px-3 py-1 pl-9 border-input" />
                        </div>
                      </div>

                      <div className="relative overflow-hidden flex-1">
                        <div className="h-full w-full rounded-[inherit]" style={{ overflow: 'auto' }}>
                          <div style={{ minWidth: '100%', display: 'table' }}>
                            <div className="p-6 pt-2">
                              <div className="grid grid-cols-2 gap-3">
                                {templates.map((t) => (
                                  <div key={t.title} onClick={() => openTemplate(t)} className="rounded-xl border border-border bg-card text-card-foreground shadow cursor-pointer p-4 transition-all hover:border-primary/50 hover:bg-accent/50">
                                    <div className="flex flex-col gap-2">
                                      <div className="flex items-start gap-2">
                                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-muted">
                                          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-4 w-4 text-muted-foreground"><path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"></path></svg>
                                        </div>
                                        <div className="min-w-0 flex-1 space-y-1">
                                          <h4 className="text-sm font-medium">{t.title}</h4>
                                          <p className="line-clamp-2 text-xs text-muted-foreground">{t.desc}</p>
                                        </div>
                                      </div>
                                      <div className="flex items-center justify-end gap-2">
                                        <div className={`h-2 w-2 rounded-full ${t.color === 'green' ? 'bg-green-500' : t.color === 'blue' ? 'bg-blue-500' : t.color === 'orange' ? 'bg-orange-500' : t.color === 'cyan' ? 'bg-cyan-500' : t.color === 'purple' ? 'bg-purple-500' : t.color === 'amber' ? 'bg-amber-500' : 'bg-gray-400'}`} />
                                        <div className="inline-flex items-center rounded-md border px-2.5 py-0.5 font-semibold focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-all duration-150 ease-in-out border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 text-xs">{t.badge}</div>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    // Detailed template view (Call Summary)
                    <form id="structured-output-form" onSubmit={handleSubmit} className="space-y-6">
                      <div className="mb-4"><p className="text-sm text-muted-foreground">Using template: <span className="font-medium">{selectedTemplate.title}</span></p></div>

                      <section className="space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wide text-text/60">Basic Info</h3>
                        <div className="space-y-4 rounded-md border border-border/60 px-4 py-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-text" htmlFor="name">Name</label>
                            <input id="name" name="name" placeholder="e.g. booking_made" maxLength={40} className="flex h-9 rounded-md text-sm placeholder:text-muted-foreground outline-none focus-visible:ring-1 ring-ring disabled:cursor-not-allowed disabled:opacity-50 shadow-sm transition-all duration-150 ease-in-out border bg-transparent px-3 py-1 w-full" />
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-start gap-2">
                              <label className="text-sm font-medium text-text" htmlFor="description">What is the purpose of this structured output?</label>
                            </div>
                            <textarea defaultValue={selectedTemplate.title === 'Call Summary' ? 'You are an expert note-taker. Summarize the call in 2-3 sentences focusing on the key points and outcomes. Be concise and capture the most important information.' : ''} className="flex text-text rounded-md text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring shadow-sm border border-input bg-transparent px-3 py-2 min-h-[60px] w-full resize-none" id="description" name="description" />
                          </div>
                        </div>
                      </section>

                      <section className="space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wide text-text/60">Schema</h3>
                        <div className="space-y-4 rounded-md border border-border/60 px-4 py-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-text/80">Type of Output</label>
                            <select defaultValue={selectedTemplate.badge || 'string'} className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm">
                              <option value="string">String</option>
                              <option value="boolean">Boolean</option>
                              <option value="number">Number</option>
                              <option value="integer">Integer</option>
                              <option value="array">Array</option>
                              <option value="object">Object</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm leading-none font-medium text-text/80">Description</label>
                            <textarea defaultValue={selectedTemplate.title === 'Call Summary' ? 'You are an expert note-taker. Summarize the call in 2-3 sentences focusing on the key points and outcomes. Be concise and capture the most important information.' : ''} className="flex w-full text-text rounded-md text-sm placeholder:text-muted-foreground shadow-sm border border-input bg-transparent px-3 py-2 min-h-[120px]" />
                          </div>
                        </div>
                      </section>

                      <section className="space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wide text-text/60">Associations</h3>
                        <div className="space-y-4 rounded-md border border-border/60 px-4 py-4">
                          <p className="text-xs text-text/60">Attach this schema to assistants and workflows so conversations can emit the structured output automatically.</p>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Linked Assistants</label>
                            <button type="button" className="w-full rounded-md border border-border px-3 py-2 text-sm text-muted-foreground">Search assistants</button>
                          </div>
                        </div>
                      </section>
                    </form>
                  )}
                </div>
            </div>

            <div className="flex-shrink-0 border-t border-border px-6 py-4">
              <div className="flex justify-end gap-3">
                <Button variant="outline" className="w-full" onClick={() => setShowCreate(false)}>Cancel</Button>
                <Button variant="primary" className="w-full" disabled>Save</Button>
              </div>
            </div>
          </div>
        </Drawer>
      
      </main>
    </div>
  );
}
