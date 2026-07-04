import React, { useContext, useState } from "react";
import { Activity, Stethoscope } from 'lucide-react'; 

import Disclaimer from "../components/Disclaimer";
import FileUpload from "../components/FileUpload";
import ModeToggle from "../components/ModeToggle";
import { ModeContext } from "../context/ModeContext";
import API from "../services/api";
import SummaryCard from "../components/SummaryCard";
import ChatPanel from "../components/ChatPanel";
import PneumoniaDetector from "../components/PneumoniaDetector";


const Logo = () => (
  <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white shadow-md">
    <Activity className="w-6 h-6" />
  </div>
);

const Footer = () => (
  <footer className="w-full bg-teal-600 text-white p-8 mt-12 text-center">
    <div className="max-w-2xl mx-auto space-y-2">
      <div className="flex justify-center gap-2 items-center font-bold">
        <Stethoscope className="w-5 h-5" /> MedVision AI
      </div>
      <p className="text-xs opacity-80">© {new Date().getFullYear()} MedVision AI Research Team. All rights reserved.</p>
    </div>
  </footer>
);

const Home = () => {
  const [extractedText, setExtractedText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const { mode } = useContext(ModeContext);

  const generateSummary = async () => {
    try {
      setLoading(true);
      const res = await API.post("/api/generate-summary", { text: extractedText, mode });
      setSummary(res.data.summary);
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header with Logo */}
        <header className="text-center space-y-4">
            <div className="flex justify-center"><Logo /></div>
            <div className="space-y-1">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">MedVision AI</h1>
                <p className="text-gray-600 dark:text-gray-400">Intelligent Medical Diagnostic Assistant</p>
            </div>
        </header>

        <Disclaimer />
        <ModeToggle />

        {/* Columnar Content */}
        <div className="space-y-8">
          <section className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6">1. Pneumonia Detection</h2>
            <PneumoniaDetector />
          </section>

          <section className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6">2. Report Analysis</h2>
            <FileUpload onSuccess={setExtractedText} />
            {extractedText && (
               <button onClick={generateSummary} disabled={loading}
                className="w-full mt-4 bg-teal-600 text-white font-bold py-3 rounded-xl hover:bg-teal-700 transition">
                 {loading ? "Generating..." : "Generate Summary"}
               </button>
            )}
            <SummaryCard summary={summary} mode={mode} />
          </section>

          <section className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6">3. Clinical Assistant</h2>
            <ChatPanel reportText={extractedText} mode={mode} />
          </section>
        </div>
      </div>
      
      {/* Footer rendered at the bottom */}
      <Footer />
    </div>
  );
};

export default Home;