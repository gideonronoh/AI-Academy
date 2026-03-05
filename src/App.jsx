import React, { useState } from 'react';
import { Cpu, Terminal, MessageSquare, Sparkles, ArrowLeft, CheckCircle, Award, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function App() {
  const [activeModule, setActiveModule] = useState(null);
  const [completedModules, setCompletedModules] = useState([]);

  const modules = [
    { id: 1, title: "Foundations", icon: <Cpu />, video: "https://www.youtube.com/embed/aircAruvnKk" },
    { id: 2, title: "Prompt Engineering", icon: <Terminal />, video: "https://www.youtube.com/embed/jC4v5AS4SIs" },
    { id: 3, title: "Chatbot Management", icon: <MessageSquare />, video: "https://www.youtube.com/embed/LhnCsygAvzY" }
  ];

  const progress = Math.round((completedModules.length / modules.length) * 100);

  // Function to generate the PDF
  const downloadCertificate = () => {
    const doc = new jsPDF({ orientation: 'landscape' });
    
    // Design the certificate
    doc.setFillColor(30, 41, 59); // Dark blue background
    doc.rect(0, 0, 297, 210, 'F');
    
    doc.setTextColor(59, 130, 246);
    doc.setFontSize(40);
    doc.text("CERTIFICATE OF COMPLETION", 148, 60, { align: "center" });
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.text("This acknowledges that a brilliant student has mastered", 148, 90, { align: "center" });
    
    doc.setFontSize(30);
    doc.setTextColor(16, 185, 129);
    doc.text("ARTIFICIAL INTELLIGENCE FOUNDATIONS", 148, 115, { align: "center" });
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(15);
    doc.text(`Issued by AI Academy on ${new Date().toLocaleDateString()}`, 148, 160, { align: "center" });

    doc.save("AI-Academy-Certificate.pdf");
  };

  if (activeModule) {
    const moduleData = modules.find(m => m.id === activeModule);
    return (
      <div className="min-h-screen bg-slate-950 text-white p-8">
        <button onClick={() => setActiveModule(null)} className="flex items-center gap-2 text-blue-400 mb-8"><ArrowLeft size={20} /> Back</button>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6">{moduleData.title}</h1>
          <iframe width="100%" height="450" src={moduleData.video} className="rounded-3xl border border-slate-800 mb-8" allowFullScreen></iframe>
          <button 
            onClick={() => { if(!completedModules.includes(moduleData.id)) setCompletedModules([...completedModules, moduleData.id]); setActiveModule(null); }}
            className="bg-emerald-600 px-10 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition-all"
          >
            Complete & Return
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div className="text-2xl font-bold text-blue-500 flex items-center gap-2"><Sparkles /> AI ACADEMY</div>
          <div className="w-64">
            <div className="h-2 bg-slate-900 rounded-full border border-slate-800">
              <div className="bg-blue-500 h-full rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-right text-xs mt-2 text-slate-500">{progress}% Complete</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {modules.map((m) => (
            <div key={m.id} className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
              <div className="flex justify-between items-start mb-4">
                <div className="text-blue-400">{m.icon}</div>
                {completedModules.includes(m.id) && <CheckCircle className="text-emerald-500" />}
              </div>
              <h2 className="text-2xl font-bold mb-6">{m.title}</h2>
              <button onClick={() => setActiveModule(m.id)} className="w-full bg-slate-800 py-3 rounded-xl hover:bg-blue-600 font-bold transition-all">
                {completedModules.includes(m.id) ? "Re-watch" : "Start"}
              </button>
            </div>
          ))}
        </div>

        {/* Graduation Section */}
        <div className={`p-10 rounded-3xl border-2 border-dashed transition-all duration-700 text-center ${progress === 100 ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-800 bg-slate-900/50 opacity-50'}`}>
          <Award size={48} className={`mx-auto mb-4 ${progress === 100 ? 'text-emerald-500 animate-bounce' : 'text-slate-700'}`} />
          <h2 className="text-3xl font-bold mb-2">Graduation</h2>
          {progress === 100 ? (
            <div>
              <p className="text-slate-300 mb-6">Congratulations! You are officially an AI Specialist.</p>
              <button onClick={downloadCertificate} className="bg-emerald-600 hover:bg-emerald-500 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 mx-auto">
                <Download size={20} /> Download Your Certificate
              </button>
            </div>
          ) : (
            <p className="text-slate-500">Complete all modules to unlock your official diploma.</p>
          )}
        </div>
      </div>
    </div>
  );
}