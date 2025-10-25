import { useNavigate } from 'react-router-dom';

export default function WidgetPlayground() {
  const navigate = useNavigate();

  return (
    <div className="grid flex-1 overflow-hidden bg-white gray:bg-background sm:flex">
      <main className="flex h-full w-full flex-col bg-background">
        <div className="border-b px-6 py-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex select-none items-center justify-center whitespace-nowrap ring-1 ring-transparent text-sm font-bold disabled:pointer-events-none disabled:opacity-50 transition-all duration-150 ease-in-out group hover:bg-accent hover:text-accent-foreground active:scale-[1] rounded-md h-8 w-8 p-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-4 w-4"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path></svg>
          </button>
        </div>

        <div className="w-full flex-1 overflow-auto p-8">
          <div className="mx-auto w-full max-w-4xl">
            <div className="rounded-lg border border-border bg-white shadow-sm gray:border-neutral-700 gray:bg-[#1a1a1c]">
              <header className="border-b border-border px-6 py-4 gray:border-neutral-700">
                <div className="flex items-center space-x-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" className="text-text"><path d="M222.41,155.16a12,12,0,0,0-11.56-.69A16,16,0,0,1,188,139,16.2,16.2,0,0,1,202.8,124a15.83,15.83,0,0,1,8,1.5A12,12,0,0,0,228,114.7V72a20,20,0,0,0-20-20H176a40.15,40.15,0,0,0-12.62-29.16,39.67,39.67,0,0,0-29.94-10.76,40.08,40.08,0,0,0-37.34,37C96,50.07,96,51,96,52H64A20,20,0,0,0,44,72v28a40.15,40.15,0,0,0-29.16,12.62A40,40,0,0,0,41.1,179.9a28.3,28.3,0,0,0,2.9.1v28a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V165.31A12,12,0,0,0,222.41,155.16ZM204,204H68V165.31a12,12,0,0,0-17.15-10.84A15.9,15.9,0,0,1,42.8,156,16.2,16.2,0,0,1,28,141.06a16,16,0,0,1,22.82-15.52A12,12,0,0,0,68,114.7V76h42.7a12,12,0,0,0,10.83-17.15A15.9,15.9,0,0,1,120,50.8,16.19,16.19,0,0,1,134.94,36a16,16,0,0,1,15.53,22.81A12,12,0,0,0,161.31,76H204v24c-1,0-1.93,0-2.9.11A40,40,0,0,0,204,180h0Z"></path></svg>
                  <h1 className="text-xl font-semibold text-text">Widget Playground</h1>
                </div>
              </header>

              <div className="space-y-8 p-6">
                <div data-state="open">
                  <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm gray:border-neutral-700 gray:bg-[#1a1a1c]">
                    <button className="flex w-full items-center justify-between border-b border-border bg-background px-6 py-4 text-left transition-colors hover:bg-background/80 gray:border-neutral-700" type="button" aria-controls="radix-:r6g:" aria-expanded={true} data-state="open">
                      <div className="flex items-center space-x-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256" className="text-text/60"><path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"></path></svg>
                        <h2 className="text-lg font-medium text-text">Widget Embed</h2>
                      </div>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256" className="text-text/40 transition-transform duration-200 rotate-180"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path></svg>
                    </button>

                    <div data-state="open" id="radix-:r6g:">
                      <div className="p-6">
                        <p className="mb-4 text-sm text-text/60">Add the following snippet to the pages where you want the conversation widget to be.</p>

                        <div className="relative">
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-sm font-medium text-text">Embed Code</span>
                            <button className="flex items-center space-x-1 text-sm text-indigo-600 hover:text-indigo-700 gray:text-indigo-400 gray:hover:text-indigo-300" onClick={() => navigator.clipboard?.writeText(embedCode)}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"></path></svg>
                              <span>Copy</span>
                            </button>
                          </div>

                          <textarea readOnly rows={6} className="w-full resize-y rounded-md border border-border bg-background p-3 font-mono text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary/20" style={{ resize: 'vertical', maxHeight: '20rem' }} defaultValue={embedCode} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* The rest of the playground UI (Mode, Appearance, Layout, etc.) - simplified controls for now */}

                <div data-state="open">
                  <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm gray:border-neutral-700 gray:bg-[#1a1a1c]">
                    <button className="flex w-full items-center justify-between border-b border-border bg-background px-6 py-4 text-left transition-colors hover:bg-background/80 gray:border-neutral-700" type="button" aria-controls="radix-:r6h:" aria-expanded={true} data-state="open">
                      <div className="flex items-center space-x-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256" className="text-text/60"><path d="M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z"></path></svg>
                        <h2 className="text-lg font-medium text-text">Mode</h2>
                      </div>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256" className="text-text/40 transition-transform duration-200 rotate-180"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path></svg>
                    </button>

                    <div data-state="open" id="radix-:r6h:">
                      <div className="p-6">
                        <p className="mb-4 text-sm text-text/60">Configure what mode will the widget support</p>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="cursor-pointer rounded-lg border-2 p-4 transition-all border-indigo-500 bg-indigo-50 gray:bg-indigo-900/20">
                            <div className="flex items-center space-x-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256" className="text-white"><path d="M216,48H40A16,16,0,0,0,24,64V224a15.84,15.84,0,0,0,9.25,14.5A16.05,16.05,0,0,0,40,240a15.89,15.89,0,0,0,10.25-3.78l.09-.07L83,208H216a16,16,0,0,0,16-16V64A16,16,0,0,0,216,48ZM160,152H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z"></path></svg>
                              </div>
                              <div>
                                <h3 className="font-medium text-text">Chat</h3>
                                <p className="text-sm text-text/60">Users will text with the widget</p>
                              </div>
                            </div>
                          </div>

                          <div className="cursor-pointer rounded-lg border-2 p-4 transition-all border-border bg-background hover:border-border/60">
                            <div className="flex items-center space-x-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-200 gray:bg-neutral-700">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256" className="text-text/60"><path d="M80,128V64a48,48,0,0,1,96,0v64a48,48,0,0,1-96,0Zm128,0a8,8,0,0,0-16,0,64,64,0,0,1-128,0,8,8,0,0,0-16,0,80.11,80.11,0,0,0,72,79.6V240a8,8,0,0,0,16,0V207.6A80.11,80.11,0,0,0,208,128Z"></path></svg>
                              </div>
                              <div>
                                <h3 className="font-medium text-text">Voice</h3>
                                <p className="text-sm text-text/60">Users will speak with the widget</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Other sections omitted for brevity */}

              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm gray:border-neutral-700 gray:bg-[#1a1a1c] mt-6">
              <div className="border-b border-border bg-background px-6 py-4 gray:border-neutral-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256" className="text-text/60"><path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.27,47,25.53a8,8,0,0,0,4.2,0c1-.26,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0Z"></path></svg>
                    <h2 className="text-lg font-medium text-text">Legal &amp; Consent</h2>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input type="checkbox" className="peer sr-only" defaultChecked />
                    <div className="peer h-6 w-11 rounded-full bg-neutral-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border-white after:bg-white after:transition-all after:content-[''] peer-checked:bg-indigo-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none gray:bg-neutral-700 gray:after:bg-neutral-300"></div>
                  </label>
                </div>
              </div>

              <div className="p-6">
                <p className="mb-6 text-sm text-text/60">Require terms and conditions</p>
                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-text">Consent Title</label>
                    <input type="text" className="w-full rounded-md border border-border bg-background p-2 text-text focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 gray:focus:border-indigo-400 gray:focus:ring-indigo-400" defaultValue="Terms and conditions" />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-text">Consent Content</label>
                    <div className="rounded-md border border-border bg-background p-3">
                      <textarea rows={4} className="w-full resize-none rounded-md border border-border bg-background p-2 text-text focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 gray:focus:border-indigo-400 gray:focus:ring-indigo-400" defaultValue={'By clicking "Agree," and each time I interact with this AI agent, I consent to the recording, storage, and sharing of my communications with third-party service providers, and as otherwise described in our Terms of Service.'} />
                      <p className="mt-2 text-xs text-text/60">Rich text supported</p>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-text">Consent Storage Key</label>
                    <div className="flex items-center space-x-2">
                      <input type="text" className="flex-1 rounded-md border border-border bg-background p-2 font-mono text-sm text-text focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 gray:focus:border-indigo-400 gray:focus:ring-indigo-400" defaultValue="vapi_widget_consent" />
                      <button className="rounded-md p-2 text-text/60 transition-colors hover:bg-neutral-100 hover:text-text gray:hover:bg-neutral-800" title="Clear stored consent" onClick={() => localStorage.removeItem('vapi_widget_consent') }>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M228,48V96a12,12,0,0,1-12,12H168a12,12,0,0,1,0-24h19l-7.8-7.8a75.55,75.55,0,0,0-53.32-22.26h-.43A75.49,75.49,0,0,0,72.39,75.57,12,12,0,1,1,55.61,58.41a99.38,99.38,0,0,1,69.87-28.47H126A99.42,99.42,0,0,1,196.2,59.23L204,67V48a12,12,0,0,1,24,0ZM183.61,180.43a75.49,75.49,0,0,1-53.09,21.63h-.43A75.55,75.55,0,0,1,76.77,179.8L69,172H88a12,12,0,0,0,0-24H40a12,12,0,0,0-12,12v48a12,12,0,0,0,24,0V189l7.8,7.8A99.42,99.42,0,0,0,130,226.06h.56a99.38,99.38,0,0,0,69.87-28.47,12,12,0,0,0-16.78-17.16Z"></path></svg>
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-text/60">Key used to store consent in browser. Click reset icon to clear.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

const embedCode = `<vapi-widget
  public-key="5ce53071-61c7-4540-bffe-068b11ce1223"
  assistant-id="ddcc22f7-bebc-46e4-82a4-376a42b8c2f0"
  mode="chat"
  theme="gray"
  base-bg-color="#000000"
  accent-color="#4f46e5"
  cta-button-color="#000000"
  cta-button-text-color="#ffffff"
  border-radius="large"
  size="full"
  position="bottom-right"
  title="TALK WITH AI"
  start-button-text="Start"
  end-button-text="End Call"
  chat-first-message="Hey, How can I help you today?"
  chat-placeholder="Type your message..."
  voice-show-transcript="true"
  consent-required="true"
  consent-title="Terms and conditions"
  consent-content="By clicking \"Agree,\" and each time I interact with this AI agent, I consent to the recording, storage, and sharing of my communications with third-party service providers, and as otherwise described in our Terms of Service."
  consent-storage-key="vapi_widget_consent"
></vapi-widget>

<script src="https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js" async type="text/javascript"></script>`;
