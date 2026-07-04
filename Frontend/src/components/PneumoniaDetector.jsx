import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Upload, X, File, Loader2 } from 'lucide-react';

export default function PneumoniaDetector() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => { if (previewUrl) URL.revokeObjectURL(previewUrl); };
  }, [previewUrl]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post('http://localhost:8000/api/classify-xray', formData);
      setResult(res.data.diagnosis);
    } catch (error) {
      setResult({ error: "Error processing image." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
        Upload a chest X-ray image to check for pneumonia.
      </label>
      
      <p className="text-sm text-gray-500">Choose an X-ray image...</p>

      {/* Hidden file input */}
      <input 
        type="file" 
        ref={fileInputRef}
        className="hidden" 
        accept="image/*" 
        onChange={handleFileChange} 
      />

      {!file ? (
        <div 
          className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 bg-gray-50 dark:bg-gray-800 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-700 transition cursor-pointer"
          onClick={() => fileInputRef.current.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files[0]) handleFileChange({ target: { files: [e.dataTransfer.files[0]] } });
          }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white dark:bg-gray-900 rounded-full border shadow-sm">
              <Upload className="w-6 h-6 text-gray-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Drag and drop file here</p>
              <p className="text-xs text-gray-500">Limit 10MB • JPG, PNG, JPEG</p>
            </div>
          </div>
          <button 
            type="button" 
            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-200 transition"
          >
            Browse files
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between p-4 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
          <div className="flex items-center gap-3">
            <File className="w-8 h-8 text-teal-600" />
            <div>
              <p className="text-sm font-medium text-gray-900">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
          </div>
          <button onClick={() => { setFile(null); setPreviewUrl(null); setResult(null); }}>
            <X className="w-5 h-5 text-gray-400 hover:text-red-500" />
          </button>
        </div>
      )}


      {file && !result && (
        <button 
          onClick={handleUpload} 
          disabled={loading}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2"
        >
          {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing...</> : "Analyze X-Ray"}
        </button>
      )}

      {/* Result Display */}
      {result && !result.error && (
        <div className="bg-slate-50 dark:bg-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 space-y-3">
          <h3 className="font-bold text-lg text-gray-800 dark:text-white">Classification Result:</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-white dark:bg-gray-800 p-3 rounded border">Normal: <span className="font-mono">{result.normal}</span></div>
            <div className="bg-white dark:bg-gray-800 p-3 rounded border">Pneumonia: <span className="font-mono">{result.pneumonia}</span></div>
          </div>
          <div className={`p-4 rounded-lg font-bold text-center ${result.label === 'Pneumonia' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
            Diagnosis: {result.label === 'Pneumonia' ? `⚠️ Pneumonia Detected with a probability of ${result.pneumonia}. Please consult a doctor.` : '✅ Normal : No pneumonia detected. The X-ray appears normal.'}
          </div>
        </div>
      )}
    </div>
  );
}