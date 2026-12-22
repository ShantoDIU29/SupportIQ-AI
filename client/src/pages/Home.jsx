
import { useState } from "react";
import {
  ArrowRight,
  Sparkles,
  Menu,
  X,
  MessageCircle,
  BrainCircuit,
  ShieldCheck,
  Zap,
  FileText,
  BarChart3,
  CheckCircle2,
  Bot,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Answers",
    description:
      "Give customers intelligent answers based on your own business knowledge.",
    color: "bg-violet-100 text-violet-600",
  },
  {
    icon: FileText,
    title: "Smart Knowledge Base",
    description:
      "Upload PDFs, FAQs and documents to build your own AI knowledge system.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Zap,
    title: "Instant Responses",
    description:
      "Reduce waiting time with fast, automated customer conversations.",
    color: "bg-amber-100 text-amber-600",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Information",
    description:
      "Ground AI responses in your approved business documents.",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description:
      "Understand customer conversations and monitor support activity.",
    color: "bg-pink-100 text-pink-600",
  },
  {
    icon: Headphones,
    title: "Human Support",
    description:
      "Allow customers to request human assistance when needed.",
    color: "bg-indigo-100 text-indigo-600",
  },
];

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <Bot size={23} />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              SupportIQ<span className="text-indigo-600">.</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">
              Features
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">
              How it works
            </a>
            <a href="#why-us" className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">
              Why SupportIQ
            </a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a href="/login" className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:text-indigo-600">
              Log in
            </a>
            <a
              href="/register"
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Get Started <ArrowRight size={16} />
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-slate-700 md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 py-5 md:hidden">
            <div className="flex flex-col gap-5">
              <a onClick={closeMenu} href="#features" className="text-sm font-semibold">Features</a>
              <a onClick={closeMenu} href="#how-it-works" className="text-sm font-semibold">How it works</a>
              <a onClick={closeMenu} href="#why-us" className="text-sm font-semibold">Why SupportIQ</a>
              <a onClick={closeMenu} href="/login" className="text-sm font-semibold">Log in</a>
              <a onClick={closeMenu} href="/register" className="rounded-xl bg-indigo-600 px-5 py-3 text-center text-sm font-semibold text-white">
                Get Started
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <main>
        <section className="relative isolate">
          <div className="absolute -right-40 -top-32 -z-10 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />
          <div className="absolute -left-40 top-40 -z-10 h-96 w-96 rounded-full bg-violet-200/30 blur-3xl" />

          <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
                <Sparkles size={16} />
                Introducing intelligent customer support
              </div>

              <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                Customer support,
                <span className="block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
                  reimagined with AI.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
                Turn your business knowledge into an intelligent AI assistant.
                Answer customer questions faster, automate support and build
                better customer experiences.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
                >
                  Start for free <ArrowRight size={18} />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
                >
                  See how it works
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-emerald-500" />
                  AI-powered answers
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-emerald-500" />
                  Your own knowledge base
                </span>
              </div>
            </div>

            {/* Chat Preview */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-indigo-200/50 to-violet-200/40 blur-2xl" />

              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-indigo-100/70">
                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-white">
                      <Bot size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">SupportIQ Assistant</h3>
                      <p className="flex items-center gap-1.5 text-xs text-emerald-600">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        AI Assistant
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                    Live Preview
                  </span>
                </div>

                <div className="space-y-6 bg-slate-50/80 p-6 sm:p-8">
                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-indigo-600 px-5 py-4 text-sm leading-6 text-white shadow-md shadow-indigo-100">
                      Hi! How long does delivery usually take?
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                      <Bot size={19} />
                    </div>
                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-100 bg-white px-5 py-4 shadow-sm">
                      <p className="mb-2 text-sm font-bold text-slate-900">
                        Hello! 👋
                      </p>
                      <p className="text-sm leading-6 text-slate-600">
                        According to our delivery policy, standard delivery
                        usually takes 2–3 business days within the city.
                      </p>
                      <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs font-medium text-indigo-600">
                        <FileText size={14} />
                        Source: Delivery Policy.pdf
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-400">
                    <MessageCircle size={18} />
                    Ask anything about our services...
                    <div className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400">
                  <Sparkles size={13} className="text-indigo-500" />
                  Powered by SupportIQ AI
                </div>
              </div>

              <div className="absolute -bottom-7 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Zap size={21} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Smart responses</p>
                  <p className="text-xs text-slate-500">Knowledge-based AI</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="bg-slate-50 py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
                Powerful features
              </span>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                Everything you need for smarter support
              </h2>
              <p className="mt-5 leading-7 text-slate-600">
                One intelligent platform to simplify customer conversations
                and improve your support workflow.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50"
                  >
                    <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color} transition group-hover:scale-110`}>
                      <Icon size={27} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-3 leading-7 text-slate-600">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
                Simple workflow
              </span>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                From documents to intelligent answers
              </h2>
            </div>

            <div className="grid gap-10 md:grid-cols-3">
              {[
                {
                  number: "01",
                  icon: FileText,
                  title: "Upload documents",
                  description: "Add your company PDFs, FAQs and business information.",
                },
                {
                  number: "02",
                  icon: BrainCircuit,
                  title: "AI learns your knowledge",
                  description: "The RAG system processes and indexes relevant information.",
                },
                {
                  number: "03",
                  icon: MessageCircle,
                  title: "Answer customers",
                  description: "Your AI assistant retrieves relevant information and responds.",
                },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="relative text-center">
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600">
                      <Icon size={34} />
                    </div>
                    <span className="text-sm font-extrabold tracking-widest text-indigo-500">
                      STEP {step.number}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mx-auto mt-3 max-w-xs leading-7 text-slate-600">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why SupportIQ */}
        <section id="why-us" className="bg-slate-950 py-24 text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">
                Why SupportIQ?
              </span>
              <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
                Make every customer conversation count.
              </h2>
              <p className="mt-6 max-w-xl leading-8 text-slate-400">
                Give your customers helpful answers while keeping your team
                focused on conversations that need a human touch.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "Business-specific knowledge",
                  "Centralized customer conversations",
                  "AI-powered support workflow",
                  "Human support when necessary",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="shrink-0 text-indigo-400" size={20} />
                    <span className="text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 sm:p-10">
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500">
                  <Sparkles size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">SupportIQ AI</h3>
                  <p className="text-sm text-slate-400">Your intelligent support partner</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-slate-400">Knowledge source</p>
                  <p className="mt-2 font-semibold">Company Knowledge Base</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-slate-400">AI architecture</p>
                  <p className="mt-2 font-semibold">Retrieval-Augmented Generation</p>
                </div>
                <div className="rounded-2xl bg-indigo-500/20 p-5">
                  <p className="text-sm text-indigo-200">Designed for</p>
                  <p className="mt-2 font-semibold">Smarter customer experiences</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 py-24">
          <div className="mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-br from-indigo-600 to-violet-600 px-7 py-16 text-center text-white shadow-2xl shadow-indigo-200 sm:px-16">
            <Sparkles className="mx-auto mb-5" size={32} />
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Ready to support smarter?
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-indigo-100">
              Build your AI-powered customer support experience with SupportIQ.
            </p>
            <a
              href="/register"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-indigo-700 transition hover:-translate-y-1 hover:bg-indigo-50"
            >
              Get Started <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <a href="#" className="flex items-center gap-2 font-extrabold text-slate-900">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Bot size={20} />
            </div>
            SupportIQ AI
          </a>
          <p className="text-sm text-slate-500">
            © 2026 SupportIQ AI. Built for smarter customer support.
          </p>
          <a href="#features" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
            Explore features ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default Home;
