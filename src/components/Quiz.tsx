import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, ClipboardCheck, AlertCircle, Camera, X, CheckCircle } from 'lucide-react';
import { Html5QrcodeScanner } from 'html5-qrcode';

export default function Quiz() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);

  useEffect(() => {
    let scanner: Html5QrcodeScanner | null = null;

    if (isScanning) {
      scanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: { width: 250, height: 250 } },
        /* verbose= */ false
      );

      scanner.render(
        (decodedText) => {
          setScanResult(decodedText);
          setIsScanning(false);
          if (scanner) {
            scanner.clear().catch(error => console.error("Failed to clear scanner", error));
          }
        },
        (error) => {
          // console.warn(error);
        }
      );
    }

    return () => {
      if (scanner) {
        scanner.clear().catch(error => console.error("Failed to clear scanner during cleanup", error));
      }
    };
  }, [isScanning]);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 font-display">Quiz & Exams</h2>
        <p className="text-gray-400">Access your assessments by scanning the exam QR code</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm flex flex-col items-center text-center relative overflow-hidden"
        >
          {isScanning ? (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-900">Scanning Exam Code...</h3>
                <button 
                  onClick={() => setIsScanning(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>
              <div id="reader" className="w-full rounded-2xl overflow-hidden border-2 border-dashed border-indigo-200"></div>
              <p className="text-xs text-gray-400">Position the QR code within the frame</p>
            </div>
          ) : scanResult ? (
            <div className="w-full flex flex-col items-center py-4">
              <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-600 mb-6">
                <CheckCircle size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 font-display mb-2">Exam Code Detected</h3>
              <p className="text-gray-500 text-sm mb-8 break-all px-4">
                {scanResult}
              </p>
              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => setScanResult(null)}
                  className="flex-1 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200 transition-all"
                >
                  Reset
                </button>
                <a 
                  href={scanResult.startsWith('http') ? scanResult : `https://google.com/search?q=${scanResult}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                >
                  Start Exam
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 mb-6">
                <Camera size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 font-display mb-2">Scan Exam Barcode</h3>
              <p className="text-gray-500 text-sm mb-8 max-w-xs">
                Scan the QR code or barcode provided by your teacher to access the examination.
              </p>
              <button 
                onClick={() => setIsScanning(true)}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group"
              >
                Launch Scanner
                <Camera size={18} className="group-hover:scale-110 transition-transform" />
              </button>
            </>
          )}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-indigo-600 p-8 rounded-[40px] text-white flex flex-col"
        >
          <div className="flex items-center gap-3 mb-6">
            <AlertCircle size={24} />
            <h3 className="text-xl font-bold font-display">Exam Guidelines</h3>
          </div>
          <ul className="space-y-4 flex-1">
            {[
              "Ensure you have a stable internet connection.",
              "Do not refresh the page during the exam.",
              "Keep your student ID ready for verification.",
              "Submit your answers before the timer ends."
            ].map((rule, i) => (
              <li key={i} className="flex items-start gap-3 text-sm opacity-90">
                <div className="w-1.5 h-1.5 rounded-full bg-white mt-1.5 shrink-0" />
                {rule}
              </li>
            ))}
          </ul>
          <div className="mt-8 pt-6 border-t border-white/20">
            <p className="text-xs font-bold uppercase tracking-widest opacity-60">Technical Support</p>
            <p className="text-sm font-medium mt-1">support@scholaris.edu</p>
          </div>
        </motion.div>
      </div>

      <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm p-8">
        <h3 className="text-lg font-bold text-gray-900 font-display mb-6">Upcoming Exams</h3>
        <div className="space-y-4">
          {[
            { title: 'Mid-Term Physics', date: 'Mar 15, 2024', time: '09:00 AM' },
            { title: 'Calculus Quiz 3', date: 'Mar 18, 2024', time: '11:30 AM' },
          ].map((exam, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-transparent hover:border-gray-100 transition-all">
              <div>
                <p className="font-bold text-gray-900">{exam.title}</p>
                <p className="text-xs text-gray-400">{exam.date} • {exam.time}</p>
              </div>
              <span className="px-4 py-1.5 bg-white rounded-xl text-[11px] font-bold text-gray-500 border border-gray-100">
                Scheduled
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
