import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle, ArrowRight, BadgeCheck, Banknote, Bot, CheckCircle2, Copy, FileText,
  Fingerprint, KeyRound, Landmark, Lock, Mail, ScanSearch, ShieldCheck, Sparkles,
  TrendingDown, TrendingUp, Wallet, X, Zap, Clock, MousePointerClick,
} from 'lucide-react';
import {
  annualCost, monthlyCost, parseText, buildSubscriptions, summarize, tagDetail, TAG_META,
  refundScript, refundAmount, SAMPLE_FREELANCER, SAMPLE_STUDENT,
  type Goal, type Subscription,
} from '@/lib/subscriptions';

const fmt = (n: number) => `$${n.toFixed(2)}`;

interface ScanResult {
  subs: Subscription[];
  parsedCount: number;
}

function LoadingSteps() {
  const [step, setStep] = useState(0);
  const steps = ['Parsing transactions…', 'Matching merchants & billing cycles…', 'Checking price history…'];
  useEffect(() => {
    const t = setInterval(() => setStep((s) => Math.min(s + 1, steps.length - 1)), 700);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="mt-6 rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
      <div className="flex items-center gap-3">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt-400 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-cobalt-600" />
        </span>
        <p className="text-sm font-semibold text-ink-700">AI scanning in progress</p>
      </div>
      <ul className="mt-4 space-y-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2 text-sm">
            {i < step ? (
              <CheckCircle2 className="h-4 w-4 text-cobalt-600" />
            ) : i === step ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-100 border-t-cobalt-600" />
            ) : (
              <span className="h-4 w-4 rounded-full border-2 border-ink-100" />
            )}
            <span className={i <= step ? 'text-ink-700' : 'text-ink-300'}>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Hero({ onScan, loading }: { onScan: (text: string) => void; loading: boolean }) {
  const [text, setText] = useState('');
  const [copiedHint, setCopiedHint] = useState('');

  const loadSample = (sample: string, name: string) => {
    setText(sample);
    setCopiedHint(name);
    setTimeout(() => setCopiedHint(''), 2200);
  };

  return (
    <header className="relative overflow-hidden border-b border-ink-900/10 bg-ivory-100 text-ink-900">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-lines"
        style={{ backgroundSize: '48px 48px' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(900px 420px at 50% -10%, rgba(37,99,235,0.06), transparent 65%)' }}
      />
      <div className="relative mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink-900 ring-1 ring-ink-900">
              <ScanSearch className="h-5 w-5 text-ivory-100" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">SubSentry AI</span>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full border border-ink-900/15 bg-white/70 px-3 py-1.5 text-xs font-semibold text-ink-600 sm:flex">
            <Lock className="h-3.5 w-3.5 text-cobalt-600" /> No bank login. Ever.
          </span>
        </nav>

        <div className="mt-12 animate-fade-up text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cobalt-600/20 bg-cobalt-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cobalt-700">
            <Sparkles className="h-3.5 w-3.5" /> Privacy-First Subscription Detective
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl">
            Stop Silent Subscription Leaks —{' '}
            <span className="text-cobalt-600 underline decoration-cobalt-300 decoration-4 underline-offset-8">
              Without Linking Your Bank
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg">
            Paste raw bank SMS alerts or statement lines. Our AI detects forgotten auto-renewals,
            spots hidden price hikes, and writes refund scripts in seconds.
          </p>
        </div>

        <div className="mt-8 animate-fade-up" style={{ animationDelay: '120ms' }}>
          <div className="rounded-3xl border border-ink-900/10 bg-white p-1.5 shadow-card">
            <div className="rounded-[20px] bg-ivory-50 p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <label htmlFor="raw" className="flex items-center gap-2 text-sm font-bold text-ink-900">
                  <FileText className="h-4 w-4 text-cobalt-600" /> Paste your bank SMS or statement lines
                </label>
                <span className="hidden items-center gap-1 text-xs font-medium text-ink-400 sm:flex">
                  <ShieldCheck className="h-3.5 w-3.5 text-mint-600" /> Processed on this device only
                </span>
              </div>
              <textarea
                id="raw"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={7}
                spellCheck={false}
                placeholder={'e.g.\nCard *4821: -14.99 USD ADOBE CREATIVE CLOUD renewal\n-29.99 USD COURSEHERO RENEWAL (was $19.99)\n-9.99 USD SPOTIFY…'}
                className="mt-3 w-full resize-y rounded-xl border border-ink-200 bg-white p-4 font-mono text-[13px] leading-relaxed text-ink-800 shadow-inner outline-none transition placeholder:text-ink-300 focus:border-cobalt-600 focus:ring-4 focus:ring-cobalt-600/10"
              />
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  onClick={() => onScan(text)}
                  disabled={loading || !text.trim()}
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-cobalt-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-cobalt-600/25 transition hover:bg-cobalt-700 hover:shadow-cobalt-600/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none sm:flex-none"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Scanning…
                    </>
                  ) : (
                    <>
                      <ScanSearch className="h-4 w-4 transition group-hover:scale-110" />
                      Scan with SubSentry AI
                    </>
                  )}
                </button>
                <span className="hidden text-xs font-medium text-ink-400 sm:block">
                  Paste text → click scan. Nothing leaves your browser.
                </span>
              </div>
              <div className="mt-4 flex flex-col gap-2 border-t border-ink-100 pt-4 sm:flex-row sm:items-center">
                <span className="text-xs font-semibold uppercase tracking-wide text-ink-400">Try a sample:</span>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    onClick={() => loadSample(SAMPLE_STUDENT, 'student')}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink-700 shadow-sm transition hover:border-cobalt-400 hover:bg-cobalt-50 active:scale-[0.98]"
                  >
                    <Landmark className="h-3.5 w-3.5 text-cobalt-600" />
                    Load Sample Student Bank SMS Alerts
                  </button>
                  <button
                    onClick={() => loadSample(SAMPLE_FREELANCER, 'freelancer')}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink-700 shadow-sm transition hover:border-cobalt-400 hover:bg-cobalt-50 active:scale-[0.98]"
                  >
                    <Wallet className="h-3.5 w-3.5 text-cobalt-600" />
                    Load Sample Freelancer Statement
                  </button>
                </div>
                {copiedHint && (
                  <span className="animate-fade-in text-xs font-semibold text-cobalt-700">
                    Sample loaded — hit “Scan with SubSentry AI”
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function MetricCard({
  icon, label, value, sub, tone, delay,
}: { icon: React.ReactNode; label: string; value: string; sub: string; tone: 'flame' | 'mint' | 'ink'; delay: number }) {
  const tones = {
    flame: { ring: 'ring-flame-200', icon: 'bg-flame-50 text-flame-600', value: 'text-flame-600' },
    mint: { ring: 'ring-mint-200', icon: 'bg-mint-50 text-mint-600', value: 'text-mint-600' },
    ink: { ring: 'ring-ink-200', icon: 'bg-ink-50 text-ink-700', value: 'text-ink-900' },
  }[tone];
  return (
    <div className={`animate-fade-up rounded-2xl border border-ink-900/10 bg-white p-5 shadow-card ring-1 ${tones.ring} transition hover:shadow-card-hover`}>
      <div className="flex items-center gap-3">
        <span className={`grid h-10 w-10 place-items-center rounded-xl ${tones.icon}`}>{icon}</span>
        <p className="text-xs font-bold uppercase tracking-wider text-ink-400">{label}</p>
      </div>
      <p className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${tones.value}`} style={{ animationDelay: `${delay}ms` }}>
        {value}
      </p>
      <p className="mt-1 text-xs font-medium text-ink-400">{sub}</p>
    </div>
  );
}

function SubscriptionCard({
  sub, onToggle, onAction,
}: { sub: Subscription; onToggle: () => void; onAction: () => void }) {
  const tag = TAG_META[sub.riskTag];
  return (
    <div className={`animate-fade-up rounded-2xl border border-ink-900/10 bg-white p-4 shadow-card ring-1 transition sm:p-5 ${
      sub.flagToCancel ? 'ring-2 ring-mint-500/60' : 'ring-ink-100'} hover:shadow-card-hover`}>
      <div className="flex items-start gap-3 sm:gap-4">
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-sm font-extrabold ring-1 ${sub.color}`}>
          {sub.initials}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate font-bold text-ink-900">{sub.name}</h3>
            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ring-1 ${tag.classes}`}>
              {sub.riskTag === 'price-hike' && <TrendingUp className="h-3 w-3" />}
              {sub.riskTag === 'zombie' && <Clock className="h-3 w-3" />}
              {sub.riskTag === 'duplicate' && <Copy className="h-3 w-3" />}
              {sub.riskTag === 'essential' && <BadgeCheck className="h-3 w-3" />}
              {tag.label}
              {sub.riskTag === 'price-hike' && ` +${sub.hikePercent}%`}
              {sub.riskTag === 'zombie' && ` ${sub.daysSinceUse}d`}
            </span>
          </div>
          <p className="mt-0.5 text-xs font-medium text-ink-400">
            {sub.category} · {sub.billingFrequency} · Last charged {sub.lastCharged}
          </p>
          <p className="mt-1.5 text-xs font-medium text-ink-500">{tagDetail(sub)}</p>
          <p className="mt-2 hidden font-mono text-[11px] text-ink-300 sm:block sm:truncate">{sub.rawLine}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-extrabold tabular-nums text-ink-900">{fmt(sub.amount)}</p>
          <p className="text-[11px] font-medium text-ink-400">{fmt(monthlyCost(sub))}/mo · {fmt(annualCost(sub))}/yr</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink-100 pt-3">
        <button
          onClick={onToggle}
          className={`group flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-3.5 text-xs font-bold transition ${
            sub.flagToCancel ? 'bg-mint-50 text-mint-700 ring-1 ring-mint-200' : 'bg-ink-50 text-ink-500 ring-1 ring-ink-200 hover:bg-ink-100'}`}
          aria-pressed={sub.flagToCancel}
        >
          <span className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${sub.flagToCancel ? 'bg-mint-600' : 'bg-ink-300'}`}>
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${sub.flagToCancel ? 'translate-x-[18px]' : 'translate-x-0.5'}`} />
          </span>
          {sub.flagToCancel ? 'Flagged to Cancel' : 'Keep'}
        </button>
        <button
          onClick={onAction}
          className="inline-flex items-center gap-1.5 rounded-lg bg-ink-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-cobalt-700 active:scale-[0.98]"
        >
          <FileText className="h-3.5 w-3.5" />
          Action &amp; Refund Script
          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}

function ScriptModal({
  sub, onClose, onClaimed,
}: { sub: Subscription; onClose: () => void; onClaimed: (amount: number) => void }) {
  const [goal, setGoal] = useState<Goal>(sub.riskTag === 'price-hike' ? 'dispute' : 'refund');
  const [copied, setCopied] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const script = refundScript(sub, goal);
  const amount = refundAmount(sub, goal);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(script);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = script;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const goals: { id: Goal; label: string; hint: string }[] = [
    { id: 'refund', label: 'Cancel & Request Full Refund', hint: 'Accidental renewal' },
    { id: 'dispute', label: 'Dispute Silent Price Increase', hint: 'Unnotified hike' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
      <div className="absolute inset-0 animate-fade-in bg-ink-950/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-2xl animate-fade-up flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between gap-4 border-b border-ink-100 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-sm font-extrabold ring-1 ${sub.color}`}>
              {sub.initials}
            </span>
            <div>
              <h2 className="font-extrabold text-ink-900">Cancel &amp; Refund Script — {sub.name}</h2>
              <p className="mt-0.5 text-xs font-medium text-ink-400">
                Tailored for {sub.supportName} · {sub.supportEmail}
              </p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-ink-400 transition hover:bg-ink-100 hover:text-ink-600">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-400">Choose your goal</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {goals.map((g) => (
              <button
                key={g.id}
                onClick={() => { setGoal(g.id); setClaimed(false); }}
                className={`rounded-xl border p-3 text-left transition ${
                  goal === g.id
                    ? 'border-cobalt-600 bg-cobalt-50/60 ring-2 ring-cobalt-600/20'
                    : 'border-ink-200 bg-white hover:border-ink-300'}`}
              >
                <span className="flex items-center gap-2 text-sm font-bold text-ink-900">
                  {g.id === 'refund' ? <Banknote className="h-4 w-4 text-mint-600" /> : <TrendingUp className="h-4 w-4 text-flame-600" />}
                  {g.label}
                </span>
                <span className="mt-0.5 block text-xs font-medium text-ink-400">{g.hint}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-xl bg-flame-50 p-3 ring-1 ring-flame-200">
            <p className="flex items-start gap-2 text-xs font-medium leading-relaxed text-flame-700">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" />
              Fill in the placeholders [Your Name] and [Account email / last 4 digits of card] before sending.
              Polite, firm, and grounded in consumer-protection rights — this gets refunds approved most often.
            </p>
          </div>

          <pre className="mt-3 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl bg-ink-900 p-4 font-mono text-[12px] leading-relaxed text-ivory-100">
{script}
          </pre>
        </div>

        <div className="flex flex-col gap-2 border-t border-ink-100 bg-ivory-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <p className="text-xs font-semibold text-ink-500">
            Potential recovery: <span className="font-extrabold text-mint-600">{fmt(amount)}</span>
          </p>
          <div className="flex gap-2">
            <button
              onClick={copy}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-ink-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-cobalt-700 active:scale-[0.98] sm:flex-none"
            >
              {copied ? <CheckCircle2 className="h-4 w-4 text-mint-500" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy Script to Clipboard'}
            </button>
            <button
              onClick={() => { if (!claimed) { onClaimed(amount); setClaimed(true); } }}
              disabled={claimed}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition active:scale-[0.98] sm:flex-none ${
                claimed
                  ? 'cursor-default bg-mint-100 text-mint-700'
                  : 'bg-cobalt-600 text-white shadow-lg shadow-cobalt-600/25 hover:bg-cobalt-700'}`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {claimed ? 'Refund Claimed' : 'Mark as Refund Claimed'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function WhyDifferent() {
  const items = [
    {
      icon: <KeyRound className="h-6 w-6" />,
      title: 'Zero Bank Credentials Required',
      body: '100% private. You never hand over logins, account numbers, or read-only bank access. Paste text, get answers — everything is analyzed on your device and nothing is stored.',
      accent: 'bg-mint-50 text-mint-600 ring-mint-200',
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: 'Silent Price-Hike Detection',
      body: 'SubSentry AI compares each merchant against its price history, flagging quiet increases like CourseHero’s $19.99 → $29.99 jump the moment they appear in your statements.',
      accent: 'bg-flame-50 text-flame-600 ring-flame-200',
    },
    {
      icon: <Bot className="h-6 w-6" />,
      title: 'Automated Refund Negotiation Scripts',
      body: 'One click generates a polite, legally persuasive letter — citing the exact charge, date, and consumer-protection grounds — ready to paste into any billing-support inbox.',
      accent: 'bg-cobalt-50 text-cobalt-600 ring-cobalt-200',
    },
  ];
  return (
    <section className="border-t border-ink-900/10 bg-ivory-100">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-cobalt-600">Why SubSentry AI is Different</span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Built for privacy. Tuned for money back.
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {items.map((it, i) => (
            <div key={it.title} className="animate-fade-up rounded-2xl border border-ink-900/10 bg-white p-6 shadow-card transition hover:shadow-card-hover" style={{ animationDelay: `${i * 80}ms` }}>
              <span className={`grid h-12 w-12 place-items-center rounded-xl ring-1 ${it.accent}`}>{it.icon}</span>
              <h3 className="mt-4 font-extrabold text-ink-900">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState('');
  const [modalSub, setModalSub] = useState<Subscription | null>(null);
  const [claimedTotal, setClaimedTotal] = useState(0);
  const [claimedIds, setClaimedIds] = useState<Set<string>>(new Set());
  const dashboardRef = useRef<HTMLDivElement>(null);

  const summary = useMemo(() => (result ? summarize(result.subs) : null), [result]);
  const savings = useMemo(
    () => (result ? result.subs.filter((s) => s.flagToCancel).reduce((sum, s) => sum + annualCost(s), 0) : 0),
    [result],
  );

  const scan = (text: string) => {
    if (!text.trim()) return;
    setError('');
    setLoading(true);
    const charges = parseText(text);
    setTimeout(() => {
      setLoading(false);
      if (charges.length === 0) {
        setError(
          'No known merchants found in that text. Try pasting lines that include merchant names like “ADOBE CREATIVE CLOUD”, “SPOTIFY”, or “COURSEHERO” — or load a sample below.',
        );
        return;
      }
      setResult({ subs: buildSubscriptions(charges), parsedCount: charges.length });
      setTimeout(() => dashboardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }, 2300);
  };

  const toggleFlag = (id: string) => {
    setResult((r) =>
      r ? { ...r, subs: r.subs.map((s) => (s.id === id ? { ...s, flagToCancel: !s.flagToCancel } : s)) } : r,
    );
  };

  const markClaimed = (id: string, amount: number) => {
    if (claimedIds.has(id)) return;
    setClaimedIds((prev) => new Set(prev).add(id));
    setClaimedTotal((t) => t + amount);
  };

  return (
    <div className="min-h-screen bg-ivory-100 font-sans antialiased">
      <Hero onScan={scan} loading={loading} />

      {loading && (
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <LoadingSteps />
        </div>
      )}

      {error && (
        <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
          <div className="animate-fade-up flex items-start gap-3 rounded-2xl border border-flame-200 bg-flame-50 p-4">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-flame-600" />
            <p className="text-sm font-medium leading-relaxed text-flame-700">{error}</p>
          </div>
        </div>
      )}

      {result && summary && (
        <main ref={dashboardRef} className="scroll-mt-4">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cobalt-600">
              <Zap className="h-4 w-4" /> Audit Complete
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
              {result.parsedCount} recurring charges found in your text
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <MetricCard
                icon={<TrendingDown className="h-5 w-5" />}
                label="Annual Leak Detected"
                value={`${fmt(summary.annualLeak)} / yr`}
                sub="Money bleeding to unused & hiked subscriptions"
                tone="flame"
                delay={0}
              />
              <MetricCard
                icon={<Banknote className="h-5 w-5" />}
                label="Potential Instant Refund"
                value={fmt(summary.instantRefund)}
                sub="Recoverable from unused & price-hiked charges"
                tone="mint"
                delay={80}
              />
              <MetricCard
                icon={<ScanSearch className="h-5 w-5" />}
                label="Active Subscriptions Found"
                value={`${summary.activeCount} recurring charges`}
                sub={`${summary.totalFound - summary.activeCount} flagged as risky of ${summary.totalFound} total`}
                tone="ink"
                delay={160}
              />
            </div>

            <div className="mt-6 animate-fade-up overflow-hidden rounded-2xl border border-ink-900/10 bg-ink-900 p-5 shadow-card sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cobalt-600/20 ring-1 ring-cobalt-400/40">
                  <Bot className="h-5 w-5 text-cobalt-300" />
                </span>
                <div className="space-y-2">
                  <p className="text-sm font-extrabold text-cobalt-300">AI Smart Insight</p>
                  {summary.insights.map((ins) => (
                    <p key={ins} className="text-sm leading-relaxed text-ivory-100">{ins}</p>
                  ))}
                  {summary.insights.length === 0 && (
                    <p className="text-sm text-ivory-100">All subscriptions look healthy — no silent hikes or zombie renewals detected.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="sticky top-3 z-30 mt-10">
              <div className="flex flex-col gap-3 rounded-2xl border border-ink-900/10 bg-white/95 p-4 shadow-card backdrop-blur sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint-50 text-mint-600 ring-1 ring-mint-200">
                    <Banknote className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-400">Total Annual Savings</p>
                    <p className="text-2xl font-extrabold tabular-nums tracking-tight text-mint-600">{fmt(savings)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 border-t border-ink-100 pt-3 sm:border-0 sm:pt-0">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-cobalt-50 text-cobalt-600 ring-1 ring-cobalt-200">
                    <MousePointerClick className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-400">Money Reclaimed</p>
                    <p className="text-2xl font-extrabold tabular-nums tracking-tight text-ink-900">{fmt(claimedTotal)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-4">
              {result.subs.map((sub, i) => (
                <div key={sub.id} style={{ animationDelay: `${i * 60}ms` }}>
                  <SubscriptionCard
                    sub={sub}
                    onToggle={() => toggleFlag(sub.id)}
                    onAction={() => setModalSub(sub)}
                  />
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      <WhyDifferent />

      <footer className="border-t border-ink-900/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="flex items-center gap-2">
            <ScanSearch className="h-5 w-5 text-cobalt-600" />
            <span className="font-extrabold text-ink-900">SubSentry AI</span>
          </div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-ink-400">
            <Fingerprint className="h-3.5 w-3.5 text-mint-600" />
            100% private — text is parsed in your browser and never stored or uploaded.
          </p>
        </div>
      </footer>

      {modalSub && (
        <ScriptModal
          sub={modalSub}
          onClose={() => setModalSub(null)}
          onClaimed={(amount) => markClaimed(modalSub.id, amount)}
        />
      )}
    </div>
  );
}
