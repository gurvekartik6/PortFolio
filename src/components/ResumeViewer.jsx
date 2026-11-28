import { useState } from "react";
import { Download, Eye, X } from "lucide-react";
import { usePortfolioContent } from "../context/PortfolioContentContext";

export default function ResumeViewer() {
  const { content: { profile } } = usePortfolioContent();
  const [open, setOpen] = useState(false);
  return <>
    <div className="flex flex-wrap gap-3">
      <button onClick={() => setOpen(true)} className="block-btn resume-view-btn inline-flex items-center gap-2 px-5 py-3 font-mono text-sm font-bold uppercase"><Eye size={16}/> View Résumé</button>
      <a href={profile.resumeUrl} download className="block-btn resume-download-btn inline-flex items-center gap-2 px-5 py-3 font-mono text-sm font-bold uppercase"><Download size={16}/> Download résumé</a>
    </div>
    {open && <div className="fixed inset-0 z-[80] p-3 sm:p-6 flex items-center justify-center" style={{background:"rgba(0,0,0,.78)"}} role="dialog" aria-modal="true" aria-label="Résumé viewer">
      <div className="w-full h-full max-w-5xl block-surface flex flex-col" style={{background:"var(--surface)"}}>
        <div className="flex items-center justify-between gap-3 p-3 border-b-[3px]" style={{borderColor:"var(--border)"}}>
          <span className="font-mono text-xs font-bold uppercase">Kartik Gurve — Résumé</span>
          <div className="flex gap-2"><a href={profile.resumeUrl} download className="block-btn p-2" aria-label="Download résumé"><Download size={16}/></a><button onClick={()=>setOpen(false)} className="block-btn p-2" aria-label="Close résumé"><X size={16}/></button></div>
        </div>
        <iframe src={profile.resumeUrl} title="Kartik Gurve résumé" className="w-full flex-1" />
      </div>
    </div>}
  </>;
}
