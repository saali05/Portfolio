import { Mic, FileText, QrCode, Database, Lock, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  if (project.visualType === 'screenshot' && project.coverImage) {
    return (
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b1020] ${className}`}
      >
        <img
          src={project.coverImage}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60" />
      </div>
    );
  }

  if (project.visualType === 'medai-pipeline') {
    return (
      <div
        className={`relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#0a0f1f] via-[#10182b] to-[#1a1026] p-5 text-white ${className}`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-300 border border-cyan-400/25">
            <Mic className="h-3 w-3" />
            MedAI Clinical Pipeline
          </span>
          <span className="font-mono text-[10px] text-white/50">Django · Groq · ReportLab</span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-2.5 py-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <Mic className="h-4 w-4 text-cyan-300" />
            <p className="mt-2 font-display text-xs font-semibold">Audio Intake</p>
            <p className="mt-0.5 text-[10px] text-white/55">Whisper large-v3</p>
          </div>
          <div className="rounded-xl border border-pink-400/25 bg-pink-500/10 p-3">
            <Sparkles className="h-4 w-4 text-pink-300" />
            <p className="mt-2 font-display text-xs font-semibold">Clinical Structuring</p>
            <p className="mt-0.5 text-[10px] text-white/60">Llama 3.3 70B JSON</p>
          </div>
          <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-3">
            <QrCode className="h-4 w-4 text-cyan-300" />
            <p className="mt-2 font-display text-xs font-semibold">PDF + QR Report</p>
            <p className="mt-0.5 text-[10px] text-white/60">Editable · ReportLab</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-white/65">
          <FileText className="h-3 w-3 text-pink-300" />
          <span>chief_complaint</span>
          <span className="text-white/30">·</span>
          <span>vitals</span>
          <span className="text-white/30">·</span>
          <span>diagnosis</span>
          <span className="text-white/30">·</span>
          <span>prescription</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'oms-flow') {
    return (
      <div
        className={`relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#0c1220] via-[#0e1729] to-[#0a1d28] p-5 text-white ${className}`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-300 border border-cyan-400/25">
            <Database className="h-3 w-3" />
            Inventory Reservation Flow
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-pink-300">
            <Lock className="h-3 w-3" />
            select_for_update()
          </span>
        </div>

        <div className="my-auto rounded-xl border border-white/10 bg-black/35 p-3.5 font-mono text-[11px] leading-relaxed">
          <p className="text-cyan-300">with <span className="text-white">transaction.atomic()</span>:</p>
          <p className="pl-3 text-white/80">
            inv = Inventory.objects.<span className="text-pink-300">select_for_update</span>()
          </p>
          <p className="pl-3 text-white/60">
            if inv.available_stock &lt; qty: raise InsufficientStockError
          </p>
          <p className="pl-3 text-emerald-300">reserve_inventory(inv, qty)</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
          <div className="flex items-center gap-1.5 text-white/75 font-mono">
            <span className="rounded bg-white/10 px-1.5 py-0.5">physical</span>
            <ArrowRight className="h-2.5 w-2.5 text-cyan-300" />
            <span className="rounded bg-pink-500/20 px-1.5 py-0.5 text-pink-200">reserved</span>
            <ArrowRight className="h-2.5 w-2.5 text-cyan-300" />
            <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 text-cyan-200">available</span>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-white/55">
            <CheckCircle2 className="h-3 w-3 text-emerald-400" />
            unique(product, warehouse)
          </span>
        </div>
      </div>
    );
  }

  // ner-extractor visual
  return (
    <div
      className={`relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#120d1d] via-[#101424] to-[#0a1824] p-5 text-white ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-pink-300 border border-pink-400/25">
          <Sparkles className="h-3 w-3" />
          spaCy v3.8 NER · V10
        </span>
        <span className="font-mono text-[10px] text-white/50">363 annotated msgs</span>
      </div>

      <div className="my-auto space-y-2.5">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[11px] leading-relaxed text-white/85">
          “Please send Rs.{' '}
          <span className="rounded bg-cyan-400/20 px-1 text-cyan-200 ring-1 ring-cyan-400/40">
            15,500
          </span>{' '}
          to{' '}
          <span className="rounded bg-pink-500/20 px-1 text-pink-200 ring-1 ring-pink-400/40">
            Priya Sharma
          </span>
          . Account{' '}
          <span className="rounded bg-indigo-400/20 px-1 text-indigo-200 ring-1 ring-indigo-400/40">
            445566778899
          </span>
          . IFSC{' '}
          <span className="rounded bg-emerald-400/20 px-1 text-emerald-200 ring-1 ring-emerald-400/40">
            HDFC0001234
          </span>
          .”
        </div>

        <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
          <div className="rounded-lg bg-black/30 px-2.5 py-1.5 text-pink-200">NAME: Priya Sharma</div>
          <div className="rounded-lg bg-black/30 px-2.5 py-1.5 text-cyan-200">AMOUNT: 15,500</div>
          <div className="rounded-lg bg-black/30 px-2.5 py-1.5 text-indigo-200">ACC: 445566778899</div>
          <div className="rounded-lg bg-black/30 px-2.5 py-1.5 text-emerald-200">IFSC: HDFC0001234</div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-white/50">
        <span>Train: 254 · Val: 54 · Test: 55</span>
        <span>Sample from repo README</span>
      </div>
    </div>
  );
}
