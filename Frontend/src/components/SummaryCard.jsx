import React from "react"
import { Upload, X, File, Loader2, FileText, Download, MessageSquare } from 'lucide-react';
import { jsPDF } from "jspdf";

const SummaryCard = ({ summary }) => {
  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    const splitText = doc.splitTextToSize(summary, 180);
    doc.text("MedVision AI - Medical Analysis Summary", 10, 10);
    doc.text(splitText, 10, 20);
    doc.save("Medical_Analysis_Summary.pdf");
  };

  return (
    <div className="mt-6 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 relative">
      <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
        <FileText className="w-5 h-5 text-teal-600"/> Analysis Summary
      </h3>
      {summary ? (
        <>
          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line mb-4">{summary}</p>
          <button 
            onClick={handleDownloadPDF}
            className="text-sm bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Download PDF Report
          </button>
        </>
      ) : (
        <div className="text-center py-10 text-gray-400">
           <FileText className="w-12 h-12 mx-auto mb-2 opacity-30" />
           <p>Upload a report to see your AI-generated analysis here.</p>
        </div>
      )}
    </div>
  );
};

export default SummaryCard
