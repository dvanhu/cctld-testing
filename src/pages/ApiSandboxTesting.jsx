import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { 
  Terminal, 
  Send, 
  Clock, 
  Copy, 
  Check, 
  AlertOctagon, 
  CheckCircle2, 
  Layers, 
  RefreshCw,
  Sliders
} from 'lucide-react';

export default function ApiSandboxTesting({ onAddToast }) {
  const [method, setMethod] = useState('GET');
  const [endpoint, setEndpoint] = useState('/api/v1/users/USR-1001');
  const [statusCode, setStatusCode] = useState(200);
  const [latencyMs, setLatencyMs] = useState(400);
  const [requestBody, setRequestBody] = useState('{\n  "role": "QA Lead",\n  "department": "Core Platform"\n}');
  
  // Flaky simulation state
  const [isFlakyMode, setIsFlakyMode] = useState(false);
  const [flakyAttempts, setFlakyAttempts] = useState(0);

  // Response state
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSendRequest = () => {
    setIsLoading(true);
    setResponse(null);

    const startTime = performance.now();

    setTimeout(() => {
      let finalStatus = statusCode;
      let finalData;

      if (isFlakyMode) {
        const nextAttempt = flakyAttempts + 1;
        setFlakyAttempts(nextAttempt);
        if (nextAttempt < 3) {
          finalStatus = 500;
          finalData = {
            error: "Internal Server Error (Simulated Flakiness)",
            attempt: nextAttempt,
            message: "Transient failure. Retry required.",
            timestamp: new Date().toISOString()
          };
        } else {
          finalStatus = 200;
          finalData = {
            message: "Request succeeded after retries!",
            totalAttemptsRequired: nextAttempt,
            timestamp: new Date().toISOString()
          };
          setFlakyAttempts(0); // reset
        }
      } else {
        // Standard Mock Responses
        switch (Number(statusCode)) {
          case 200:
            finalData = {
              status: "success",
              data: {
                id: "USR-1001",
                name: "Sarah Connor",
                email: "sarah.c@cyberdyne.org",
                role: "Admin",
                active: true,
                metadata: {
                  sessionCount: 142,
                  lastLogin: "2026-10-19T11:00:00Z"
                }
              }
            };
            break;
          case 201:
            finalData = {
              status: "created",
              createdId: "RES-" + Math.floor(Math.random() * 90000 + 10000),
              payloadReceived: method === 'POST' ? JSON.parse(requestBody || '{}') : null
            };
            break;
          case 400:
            finalData = {
              error: "Bad Request",
              code: "INVALID_FIELD_FORMAT",
              details: ["Parameter 'email' does not conform to RFC 5322."]
            };
            break;
          case 401:
            finalData = {
              error: "Unauthorized",
              message: "Missing or expired Bearer authorization header."
            };
            break;
          case 404:
            finalData = {
              error: "Not Found",
              resource: endpoint,
              message: "Requested entity could not be located in database."
            };
            break;
          case 500:
          default:
            finalData = {
              error: "Internal Server Error",
              requestId: "req_err_" + Math.random().toString(36).substring(7),
              message: "Database connection pool exhausted."
            };
        }
      }

      const elapsed = Math.round(performance.now() - startTime);

      const responseObj = {
        status: Number(finalStatus),
        statusText: finalStatus === 200 ? 'OK' : finalStatus === 201 ? 'Created' : finalStatus === 400 ? 'Bad Request' : finalStatus === 401 ? 'Unauthorized' : finalStatus === 404 ? 'Not Found' : 'Internal Server Error',
        responseTimeMs: elapsed,
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'x-request-id': 'req_' + Math.random().toString(36).substring(7),
          'x-powered-by': 'TestArena-MockServer/2.4',
          'access-control-allow-origin': '*'
        },
        data: finalData
      };

      setResponse(responseObj);
      setIsLoading(false);

      if (onAddToast) {
        if (finalStatus < 400) {
          onAddToast(`HTTP ${finalStatus} ${responseObj.statusText} (${elapsed}ms)`, 'success');
        } else {
          onAddToast(`HTTP ${finalStatus} ${responseObj.statusText} (${elapsed}ms)`, 'error');
        }
      }
    }, latencyMs);
  };

  const copyResponseJson = () => {
    if (!response) return;
    navigator.clipboard.writeText(JSON.stringify(response.data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="api-sandbox-page" className="animate-fadeIn space-y-8">
      <PageHeader
        pageId="api-sandbox"
        title="REST API Mock & Network Simulator"
        subtitle="Practice testing HTTP methods, HTTP response status codes, simulated network latencies, response header assertions, and retry logic against flaky endpoints."
        badge="REST API Lab"
        locatorCount="12+"
        testScenarios={[
          'Assert response status code matching spoofed HTTP response (#response-status-badge)',
          'Simulate variable latency (0-3000ms) to test API timeout handling',
          'Enable Flaky Endpoint Simulator to test automation retry mechanics (#flaky-mode-toggle)',
          'Inspect and copy JSON response payload (#response-json-viewer)'
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Request Configuration Panel */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-indigo-400" />
              <h2 className="text-sm font-bold text-white">HTTP Request Configurator</h2>
            </div>
            <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              REST Client
            </span>
          </div>

          {/* URL & Method */}
          <div className="flex items-center gap-2">
            <select
              id="http-method-select"
              data-testid="http-method-select"
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="bg-slate-950 border border-slate-700 font-bold text-xs rounded-xl px-3 py-2.5 text-blue-400 focus:outline-none focus:border-blue-500"
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>

            <input
              id="api-endpoint-input"
              data-testid="api-endpoint-input"
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Latency & Status Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300">Simulate Latency:</label>
                <span id="latency-ms-display" className="text-xs font-mono font-bold text-indigo-400">{latencyMs} ms</span>
              </div>
              <input
                id="latency-slider"
                data-testid="latency-slider"
                type="range"
                min="0"
                max="3000"
                step="100"
                value={latencyMs}
                onChange={(e) => setLatencyMs(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>Instant (0ms)</span>
                <span>1500ms</span>
                <span>3000ms</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Spoof HTTP Status:</label>
              <select
                id="status-code-select"
                data-testid="status-code-select"
                value={statusCode}
                onChange={(e) => setStatusCode(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
              >
                <option value="200">200 OK (Standard Success)</option>
                <option value="201">201 Created (Resource Created)</option>
                <option value="400">400 Bad Request (Validation Error)</option>
                <option value="401">401 Unauthorized (Auth Header Missing)</option>
                <option value="404">404 Not Found (Missing Entity)</option>
                <option value="500">500 Server Error (Unhandled Exception)</option>
              </select>
            </div>
          </div>

          {/* Flaky Endpoint Toggle (Testing Retries) */}
          <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <AlertOctagon className="w-4 h-4 text-amber-400" />
                <span>Flaky Endpoint Simulation</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Fails with 500 on attempts 1 & 2, then succeeds on attempt 3. Perfect for testing test retries.
              </p>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                id="flaky-mode-toggle"
                data-testid="flaky-toggle"
                checked={isFlakyMode}
                onChange={(e) => {
                  setIsFlakyMode(e.target.checked);
                  setFlakyAttempts(0);
                }}
                className="accent-amber-500 w-4 h-4"
              />
              <span className="text-xs font-mono text-amber-400 font-semibold">{isFlakyMode ? 'Active' : 'Off'}</span>
            </label>
          </div>

          {/* Request Body (For POST/PUT) */}
          {['POST', 'PUT'].includes(method) && (
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">JSON Request Body</label>
              <textarea
                id="request-body-input"
                data-testid="request-body"
                rows={4}
                value={requestBody}
                onChange={(e) => setRequestBody(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 font-mono text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>
          )}

          {/* Send Button */}
          <button
            id="send-request-btn"
            data-testid="send-request-btn"
            onClick={handleSendRequest}
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-900/50 text-white font-semibold text-xs shadow-lg shadow-indigo-600/20 transition flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Simulating Network Request ({latencyMs}ms)...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Send Mock Request</span>
              </>
            )}
          </button>
        </div>

        {/* Response Viewer Panel */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Response Inspector</h3>
              {response && (
                <div className="flex items-center gap-2">
                  <span 
                    id="response-status-badge"
                    data-testid="response-status-code"
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                      response.status < 400
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                    }`}
                  >
                    {response.status} {response.statusText}
                  </span>
                  <span id="response-time-badge" className="text-[11px] font-mono text-slate-400">
                    {response.responseTimeMs} ms
                  </span>
                </div>
              )}
            </div>

            {response ? (
              <div className="space-y-4">
                {/* Headers accordion preview */}
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] font-mono space-y-1">
                  <div className="text-slate-500 font-bold mb-1">Response Headers:</div>
                  {Object.entries(response.headers).map(([k, v]) => (
                    <div key={k} className="text-slate-400">
                      <span className="text-slate-500">{k}:</span> {v}
                    </div>
                  ))}
                </div>

                {/* Pretty JSON Response */}
                <div className="relative group">
                  <button
                    id="copy-api-response-btn"
                    data-testid="copy-response-json"
                    onClick={copyResponseJson}
                    className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-medium transition flex items-center gap-1"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <div className="p-4 bg-[#060a12] rounded-xl border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto max-h-72">
                    <pre id="response-json-viewer">
                      {JSON.stringify(response.data, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-slate-500 text-xs">
                <Terminal className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <span>Configure request parameters and click "Send Mock Request"</span>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-500">
            <strong>Assertion Locator:</strong> Check <code className="text-indigo-400">#response-status-badge</code> and inspect <code className="text-indigo-400">#response-json-viewer</code>.
          </div>
        </div>

      </div>
    </div>
  );
}
