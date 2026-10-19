import React, { useState, useRef } from 'react';
import PageHeader from '../components/PageHeader';
import { 
  Move, 
  UploadCloud, 
  Star, 
  PenTool, 
  FileCheck, 
  Trash2, 
  Plus, 
  CheckCircle2, 
  GripVertical,
  Check
} from 'lucide-react';

export default function InteractionTesting({ onAddToast }) {
  // Kanban Drag and Drop State
  const [tasks, setTasks] = useState([
    { id: 'task-1', text: 'Write Playwright E2E suite', column: 'todo' },
    { id: 'task-2', text: 'Validate 2FA OTP security rules', column: 'todo' },
    { id: 'task-3', text: 'Audit table accessibility and aria-labels', column: 'inprogress' },
    { id: 'task-4', text: 'Configure CI test runner docker image', column: 'done' },
  ]);
  const [draggedTaskId, setDraggedTaskId] = useState(null);

  // File Upload State
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  // Star Rating State
  const [rating, setRating] = useState(4);
  const [hoverRating, setHoverRating] = useState(0);

  // Signature Canvas State
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [savedSignatureUrl, setSavedSignatureUrl] = useState(null);

  // Kanban Drag Handlers
  const handleDragStart = (e, id) => {
    setDraggedTaskId(id);
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetColumn) => {
    e.preventDefault();
    if (!draggedTaskId) return;
    setTasks(prev => prev.map(t => t.id === draggedTaskId ? { ...t, column: targetColumn } : t));
    setDraggedTaskId(null);
    if (onAddToast) onAddToast(`Moved card to ${targetColumn}`, 'info');
  };

  // File Upload Simulation
  const handleFileSelect = (file) => {
    if (!file) return;
    setUploadedFile({
      name: file.name,
      size: (file.size / 1024).toFixed(1) + ' KB',
      type: file.type || 'unknown'
    });
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          if (onAddToast) onAddToast(`Uploaded ${file.name} successfully`, 'success');
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  // Canvas Drawing Handlers
  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#60a5fa';
    setIsDrawing(true);
    setHasSignature(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
    setSavedSignatureUrl(null);
  };

  const saveCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL();
    setSavedSignatureUrl(dataUrl);
    if (onAddToast) onAddToast('Signature captured and stored', 'success');
  };

  return (
    <div id="interactions-page" className="animate-fadeIn space-y-8">
      <PageHeader
        pageId="interactions"
        title="Drag & Drop, Sliders, Uploads & Canvas"
        subtitle="Practice testing mouse gestures, drag-and-drop operations, HTML5 file uploads, ratings, and canvas drawing coordinates."
        badge="Interactions Lab"
        locatorCount="15+"
        testScenarios={[
          'Drag Kanban tasks between columns (#col-todo, #col-inprogress, #col-done)',
          'Simulate file drag and drop upload to #dropzone and verify progress bar',
          'Automate star rating clicks and verify value display (#rating-value-display)',
          'Simulate mouse click-drag drawing on HTML canvas (#signature-canvas)'
        ]}
      />

      {/* 1. Kanban Drag and Drop Board */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Move className="w-5 h-5 text-blue-400" />
            <div>
              <h2 className="text-sm font-bold text-white">1. HTML5 Drag-and-Drop Kanban Board</h2>
              <p className="text-xs text-slate-400">Drag task cards between columns</p>
            </div>
          </div>
          <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
            draggable="true"
          </span>
        </div>

        <div id="kanban-board" className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Column: To Do */}
          <div
            id="col-todo"
            data-testid="column-todo"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'todo')}
            className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 min-h-[220px] flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" /> To Do
              </span>
              <span className="text-xs text-slate-500 font-mono">
                {tasks.filter(t => t.column === 'todo').length}
              </span>
            </div>

            <div className="space-y-2.5 flex-1">
              {tasks.filter(t => t.column === 'todo').map(task => (
                <div
                  key={task.id}
                  id={task.id}
                  data-testid={task.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, task.id)}
                  className="p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500 cursor-grab active:cursor-grabbing text-xs text-slate-200 flex items-center justify-between shadow-sm transition"
                >
                  <span>{task.text}</span>
                  <GripVertical className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Column: In Progress */}
          <div
            id="col-inprogress"
            data-testid="column-inprogress"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'inprogress')}
            className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 min-h-[220px] flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400" /> In Progress
              </span>
              <span className="text-xs text-slate-500 font-mono">
                {tasks.filter(t => t.column === 'inprogress').length}
              </span>
            </div>

            <div className="space-y-2.5 flex-1">
              {tasks.filter(t => t.column === 'inprogress').map(task => (
                <div
                  key={task.id}
                  id={task.id}
                  data-testid={task.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, task.id)}
                  className="p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500 cursor-grab active:cursor-grabbing text-xs text-slate-200 flex items-center justify-between shadow-sm transition"
                >
                  <span>{task.text}</span>
                  <GripVertical className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Column: Done */}
          <div
            id="col-done"
            data-testid="column-done"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'done')}
            className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 min-h-[220px] flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> Done
              </span>
              <span className="text-xs text-slate-500 font-mono">
                {tasks.filter(t => t.column === 'done').length}
              </span>
            </div>

            <div className="space-y-2.5 flex-1">
              {tasks.filter(t => t.column === 'done').map(task => (
                <div
                  key={task.id}
                  id={task.id}
                  data-testid={task.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, task.id)}
                  className="p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500 cursor-grab active:cursor-grabbing text-xs text-slate-200 flex items-center justify-between shadow-sm transition"
                >
                  <span>{task.text}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Grid for Upload & Canvas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* File Drag and Drop Zone */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <UploadCloud className="w-5 h-5 text-indigo-400" />
            <div>
              <h2 className="text-sm font-bold text-white">2. File Upload Dropzone</h2>
              <p className="text-xs text-slate-400">Drag files or click to trigger file input</p>
            </div>
          </div>

          <div
            id="dropzone"
            data-testid="file-dropzone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleFileSelect(e.dataTransfer.files[0]);
              }
            }}
            onClick={() => fileInputRef.current?.click()}
            className="p-8 border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-2xl bg-slate-950/60 flex flex-col items-center justify-center cursor-pointer transition text-center group"
          >
            <input
              type="file"
              id="file-input"
              data-testid="file-upload-input"
              ref={fileInputRef}
              onChange={(e) => e.target.files && handleFileSelect(e.target.files[0])}
              className="hidden"
            />
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <UploadCloud className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold text-slate-200">
              Drop test files here, or <span className="text-indigo-400 underline">browse</span>
            </p>
            <p className="text-[11px] text-slate-500 mt-1">Accepts PNG, PDF, JSON, CSV files</p>
          </div>

          {/* Upload Progress & Details */}
          {uploadedFile && (
            <div id="uploaded-file-card" className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="font-semibold" id="uploaded-filename">{uploadedFile.name}</span>
                <span className="text-slate-500 text-[11px] font-mono">{uploadedFile.size}</span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div 
                  id="upload-progress-bar"
                  data-testid="upload-progress"
                  className="bg-indigo-500 h-full transition-all duration-200" 
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">{isUploading ? 'Uploading...' : 'Upload Complete'}</span>
                <span id="upload-percent-text" className="font-mono text-indigo-400 font-bold">{uploadProgress}%</span>
              </div>
            </div>
          )}

          {/* Star Rating Control */}
          <div className="pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-300">Interactive Rating:</span>
              <span id="rating-value-display" className="text-xs font-bold font-mono text-amber-400">{rating} / 5 Stars</span>
            </div>
            <div id="star-rating-container" className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  id={`star-${star}`}
                  data-testid={`star-${star}`}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 text-slate-600 hover:text-amber-400 transition"
                >
                  <Star className={`w-5 h-5 ${
                    (hoverRating || rating) >= star ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                  }`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Canvas Signature Pad */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <PenTool className="w-5 h-5 text-blue-400" />
              <div>
                <h2 className="text-sm font-bold text-white">3. Canvas Signature Pad</h2>
                <p className="text-xs text-slate-400">Mouse coordinate drawing & capture</p>
              </div>
            </div>
            <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              HTML5 &lt;canvas&gt;
            </span>
          </div>

          <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950">
            <canvas
              ref={canvasRef}
              id="signature-canvas"
              data-testid="signature-canvas"
              width={400}
              height={160}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              className="w-full h-40 bg-slate-950 cursor-crosshair touch-none"
            />
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              id="clear-canvas-btn"
              data-testid="clear-signature"
              onClick={clearCanvas}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            >
              Clear Canvas
            </button>

            <button
              id="save-canvas-btn"
              data-testid="save-signature"
              onClick={saveCanvas}
              disabled={!hasSignature}
              className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white transition flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Capture Signature</span>
            </button>
          </div>

          {savedSignatureUrl && (
            <div id="captured-signature-preview" className="p-3 rounded-xl bg-slate-950 border border-emerald-500/40 text-xs text-emerald-300 animate-fadeIn">
              <div className="font-semibold text-emerald-400 mb-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Signature Rendered:
              </div>
              <img src={savedSignatureUrl} alt="Signature Preview" className="h-12 border border-slate-800 rounded bg-slate-900 px-2" />
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
