export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1E2923] font-sans">

      {/* ── NAV ─────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-[#FAF9F6]/90 backdrop-blur-sm border-b border-[#E5E2DB]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {/* logo mark */}
            <span className="inline-flex items-center justify-center w-8 h-8 bg-[#1E2923] rounded-sm">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="5" height="5" fill="#C5A880" />
                <rect x="9" y="2" width="5" height="5" fill="#FAF9F6" opacity="0.6" />
                <rect x="2" y="9" width="5" height="5" fill="#FAF9F6" opacity="0.6" />
                <rect x="9" y="9" width="5" height="5" fill="#C5A880" opacity="0.5" />
              </svg>
            </span>
            <span className="font-bold text-sm tracking-tight text-[#1E2923]">Spatia<span className="text-[#C5A880]">AI</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A554F]">
            <a href="#features" className="hover:text-[#1E2923] transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-[#1E2923] transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-[#1E2923] transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-[#1E2923] transition-colors">FAQ</a>
          </nav>
          <a
            href="#waitlist"
            className="inline-flex items-center gap-2 bg-[#1E2923] text-[#FAF9F6] text-sm font-semibold px-5 py-2.5 rounded-sm hover:bg-[#2d3e37] transition-colors"
          >
            Get Early Access
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2.5 7H11.5M7.5 3L11.5 7L7.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </header>

      {/* ── HERO ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-32 px-6 md:px-10">
        {/* subtle decorative line grid */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-[#E5E2DB]/60" />
          <div className="absolute top-0 left-1/4 w-px h-full bg-[#E5E2DB]/40" />
          <div className="absolute top-0 right-1/4 w-px h-full bg-[#E5E2DB]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          {/* eyebrow */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#4A554F] border border-[#C5A880]/40 bg-[#C5A880]/8 px-4 py-2 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] inline-block" />
              AI-Powered Design Intelligence
            </span>
          </div>

          {/* headline */}
          <h1 className="text-center text-[2.6rem] leading-[1.1] font-extrabold tracking-tight md:text-6xl lg:text-7xl text-[#1E2923] text-balance max-w-4xl mx-auto">
            Transform Spatial Concepts Into{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Refined Realities</span>
              <span className="absolute bottom-1 left-0 w-full h-[6px] bg-[#C5A880]/30 -z-0 rounded-sm" aria-hidden="true" />
            </span>
          </h1>

          {/* sub-headline */}
          <p className="mt-6 text-center text-base md:text-lg text-[#4A554F] leading-relaxed max-w-2xl mx-auto text-balance">
            Upload any room or design photo and receive instant AI-powered aesthetic analysis, spatial intelligence, and high-fidelity design suggestions — built exclusively for professional interior designers.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#waitlist"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1E2923] text-[#FAF9F6] font-semibold px-8 py-4 rounded-sm hover:bg-[#2d3e37] transition-colors text-sm"
            >
              Join the Waitlist — Free
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 7H11.5M7.5 3L11.5 7L7.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#1E2923] text-[#1E2923] font-semibold px-8 py-4 rounded-sm hover:bg-[#1E2923]/5 transition-colors text-sm"
            >
              See How It Works
            </a>
          </div>

          {/* trust micro-badges */}
          <div className="mt-8 flex items-center justify-center gap-6 flex-wrap text-xs text-[#6B7280]">
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M7 1L8.5 5.5H13L9.25 8.25L10.75 12.75L7 10L3.25 12.75L4.75 8.25L1 5.5H5.5L7 1Z" fill="#C5A880"/></svg>
              No credit card required
            </span>
            <span className="w-1 h-1 rounded-full bg-[#E5E2DB]" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M7 1.5L8.5 5.5H13L9.25 8.25L10.75 12.5L7 10L3.25 12.5L4.75 8.25L1 5.5H5.5L7 1.5Z" fill="#C5A880"/></svg>
              Early access pricing locked in
            </span>
            <span className="w-1 h-1 rounded-full bg-[#E5E2DB]" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M7 1.5L8.5 5.5H13L9.25 8.25L10.75 12.5L7 10L3.25 12.5L4.75 8.25L1 5.5H5.5L7 1.5Z" fill="#C5A880"/></svg>
              Cancel anytime
            </span>
          </div>

          {/* hero visual */}
          <div className="mt-16 relative max-w-5xl mx-auto">
            <div className="rounded-lg border border-[#E5E2DB] bg-white shadow-[0_8px_40px_rgba(30,41,35,0.08)] overflow-hidden">
              {/* mock browser bar */}
              <div className="h-10 bg-[#F2F0EC] border-b border-[#E5E2DB] flex items-center px-4 gap-2">
                <span className="w-3 h-3 rounded-full bg-[#E5E2DB]" />
                <span className="w-3 h-3 rounded-full bg-[#E5E2DB]" />
                <span className="w-3 h-3 rounded-full bg-[#E5E2DB]" />
                <div className="ml-4 flex-1 max-w-xs h-5 rounded-sm bg-[#E5E2DB]/70 text-[11px] flex items-center px-3 text-[#9CA3AF]">app.spatia.ai/analyze</div>
              </div>
              {/* split layout */}
              <div className="grid md:grid-cols-2 min-h-[320px] md:min-h-[420px]">
                {/* left: upload zone */}
                <div className="bg-[#F2F0EC] flex flex-col items-center justify-center p-8 border-r border-[#E5E2DB]">
                  <div className="w-full max-w-xs aspect-[4/3] rounded border-2 border-dashed border-[#C5A880]/50 bg-[#FAF9F6] flex flex-col items-center justify-center gap-3 text-center p-6">
                    <div className="w-12 h-12 rounded-full bg-[#1E2923]/6 flex items-center justify-center">
                      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                        <path d="M11 14V4M11 4L7.5 7.5M11 4L14.5 7.5" stroke="#1E2923" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3 17H19" stroke="#1E2923" strokeWidth="1.5" strokeLinecap="round"/>
                        <path d="M5 17V15C5 13.9 5.9 13 7 13H15C16.1 13 17 13.9 17 15V17" stroke="#1E2923" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <p className="text-sm font-semibold text-[#1E2923]">Drop your room photo here</p>
                    <p className="text-xs text-[#6B7280]">JPG, PNG or HEIC up to 20MB</p>
                    <button className="mt-1 text-xs font-semibold text-[#FAF9F6] bg-[#1E2923] px-4 py-2 rounded-sm hover:bg-[#2d3e37] transition-colors">Browse files</button>
                  </div>
                  <div className="mt-4 flex items-center gap-3 text-[10px] font-medium text-[#6B7280] uppercase tracking-wider">
                    <span>Living Room</span><span className="w-1 h-1 rounded-full bg-[#C5A880]" aria-hidden="true" /><span>Bedroom</span><span className="w-1 h-1 rounded-full bg-[#C5A880]" aria-hidden="true" /><span>Kitchen</span>
                  </div>
                </div>
                {/* right: AI insights panel */}
                <div className="bg-white p-7 flex flex-col gap-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A880] mb-3">AI Insight Report</p>
                    {/* score bars */}
                    {[
                      { label: "Spatial Balance", score: 87 },
                      { label: "Colour Harmony", score: 73 },
                      { label: "Lighting Quality", score: 91 },
                      { label: "Style Cohesion", score: 68 },
                    ].map(({ label, score }) => (
                      <div key={label} className="mb-3">
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-xs font-medium text-[#4A554F]">{label}</span>
                          <span className="text-xs font-bold text-[#1E2923]">{score}/100</span>
                        </div>
                        <div className="h-1.5 w-full bg-[#F2F0EC] rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${score}%`, background: score >= 85 ? '#1E2923' : score >= 75 ? '#4A554F' : '#C5A880' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-[#E5E2DB] pt-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A880] mb-2">AI Suggestions</p>
                    <ul className="space-y-2">
                      {[
                        "Consider warm pendant lighting to enhance the reading nook",
                        "Introduce a mid-century accent chair in terracotta for focal tension",
                        "Redistribute textiles to soften the eastern wall",
                      ].map((s, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#4A554F] leading-relaxed">
                          <span className="w-4 h-4 mt-0.5 flex-shrink-0 rounded-full bg-[#1E2923] flex items-center justify-center text-[9px] font-bold text-[#FAF9F6]">{i + 1}</span>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className="mt-auto text-xs font-semibold text-[#1E2923] border border-[#1E2923] px-4 py-2.5 rounded-sm hover:bg-[#1E2923] hover:text-[#FAF9F6] transition-colors self-start">
                    Generate Full Report →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEM / SOLUTION ──────────────────────────────── */}
      <section className="py-24 px-6 md:px-10 bg-[#1E2923]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* problem */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A880] mb-4">The Problem</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#FAF9F6] leading-tight text-balance mb-6">
                Great design vision, limited by slow feedback loops
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="7.5" stroke="#C5A880" strokeWidth="1.5"/><path d="M9 5V9.5L12 11.5" stroke="#C5A880" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    ),
                    text: "Weeks spent iterating concepts manually, slowing client approval cycles"
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M2 14L9 4L16 14H2Z" stroke="#C5A880" strokeWidth="1.5" strokeLinejoin="round"/><path d="M9 8V11" stroke="#C5A880" strokeWidth="1.5" strokeLinecap="round"/><circle cx="9" cy="13" r="0.75" fill="#C5A880"/></svg>
                    ),
                    text: "Subjective aesthetic judgements with no quantifiable spatial analysis"
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2" y="4" width="14" height="10" rx="1.5" stroke="#C5A880" strokeWidth="1.5"/><path d="M6 8H12M6 11H10" stroke="#C5A880" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    ),
                    text: "Difficulty communicating nuanced design direction to clients without tangible visuals"
                  },
                ].map(({ icon, text }, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-sm bg-[#FAF9F6]/5 border border-[#FAF9F6]/10 flex items-center justify-center flex-shrink-0">{icon}</div>
                    <p className="text-sm text-[#D1CFC9] leading-relaxed mt-1.5">{text}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* solution */}
            <div className="border-l border-[#FAF9F6]/10 md:pl-16">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A880] mb-4">The Solution</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#FAF9F6] leading-tight text-balance mb-6">
                AI that speaks the language of design professionals
              </h2>
              <p className="text-sm text-[#D1CFC9] leading-relaxed mb-8">
                SpatiaAI analyzes your uploaded room photos using trained computer vision models to deliver quantified aesthetic scores, spatial intelligence insights, and high-fidelity AI-generated design suggestions — all in under 60 seconds.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "60s", label: "Average analysis time" },
                  { value: "4×", label: "Faster client sign-off" },
                  { value: "98%", label: "Designer satisfaction" },
                  { value: "12+", label: "Design dimensions scored" },
                ].map(({ value, label }) => (
                  <div key={label} className="bg-[#FAF9F6]/5 border border-[#FAF9F6]/10 rounded-sm p-4">
                    <p className="text-2xl font-extrabold text-[#FAF9F6]">{value}</p>
                    <p className="text-xs text-[#9CA3A0] mt-1 leading-snug">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ────────────────────────────────────────── */}
      <section id="features" className="py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A880] mb-3">What You Get</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E2923] text-balance">
              Every insight a designer needs, instantly
            </h2>
            <p className="mt-4 text-sm text-[#4A554F] leading-relaxed max-w-xl mx-auto">
              From aesthetic scoring to spatial layout intelligence, SpatiaAI surfaces the professional-grade insights that elevate your practice.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Aesthetic analysis icon">
                    <path d="M3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12" stroke="#1E2923" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M12 21C9.79086 21 7.79086 20.1046 6.34315 18.6569" stroke="#1E2923" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M12 21C14.2091 21 16.2091 20.1046 17.6569 18.6569" stroke="#1E2923" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="12" cy="12" r="3" fill="#C5A880"/>
                    <path d="M12 9V7M12 17V15M15 12H17M7 12H9" stroke="#1E2923" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                ),
                title: "Instant Aesthetic Analysis",
                desc: "Receive a comprehensive 12-dimension aesthetic scorecard covering colour harmony, spatial balance, lighting, style cohesion and more — within seconds of upload."
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Spatial intelligence icon">
                    <rect x="3" y="3" width="8" height="8" rx="1" stroke="#1E2923" strokeWidth="1.5"/>
                    <rect x="13" y="3" width="8" height="8" rx="1" fill="#C5A880" fillOpacity="0.2" stroke="#1E2923" strokeWidth="1.5"/>
                    <rect x="3" y="13" width="8" height="8" rx="1" fill="#C5A880" fillOpacity="0.2" stroke="#1E2923" strokeWidth="1.5"/>
                    <rect x="13" y="13" width="8" height="8" rx="1" stroke="#1E2923" strokeWidth="1.5"/>
                  </svg>
                ),
                title: "Spatial Intelligence",
                desc: "AI-detected spatial relationships, proportion analysis, and furniture placement feedback grounded in design principles — helping you make informed spatial decisions."
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Design suggestions icon">
                    <path d="M12 2L14.5 9H21.5L16 13.5L18.5 20.5L12 16.5L5.5 20.5L8 13.5L2.5 9H9.5L12 2Z" stroke="#1E2923" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M12 2L14.5 9H21.5L16 13.5L18.5 20.5L12 16.5" fill="#C5A880" fillOpacity="0.15"/>
                  </svg>
                ),
                title: "AI Design Suggestions",
                desc: "Receive specific, actionable design recommendations — from material substitutions to furniture additions — tailored to elevate the existing room aesthetic."
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Style exploration icon">
                    <path d="M4 6H20" stroke="#1E2923" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M4 12H14" stroke="#1E2923" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M4 18H10" stroke="#1E2923" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="18" cy="15" r="3" fill="#C5A880" fillOpacity="0.3" stroke="#1E2923" strokeWidth="1.5"/>
                    <path d="M20.5 17.5L22 19" stroke="#1E2923" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                ),
                title: "Multi-Style Exploration",
                desc: "Explore how your space transforms across design directions — Japandi, Bauhaus, Coastal, Contemporary — with AI-generated visual previews of each approach."
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Client presentation icon">
                    <rect x="2" y="4" width="20" height="14" rx="2" stroke="#1E2923" strokeWidth="1.5"/>
                    <path d="M8 18L10 20H14L16 18" stroke="#1E2923" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M9 10L11 12L15 8" stroke="#C5A880" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                title: "Client Presentation Mode",
                desc: "Export polished, branded insight reports that you can share directly with clients — accelerating concept alignment and reducing revision rounds."
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Project library icon">
                    <path d="M3 5C3 3.89543 3.89543 3 5 3H9C10.1046 3 11 3.89543 11 5V19C11 20.1046 10.1046 21 9 21H5C3.89543 21 3 20.1046 3 19V5Z" stroke="#1E2923" strokeWidth="1.5"/>
                    <path d="M13 5C13 3.89543 13.8954 3 15 3H19C20.1046 3 21 3.89543 21 5V11C21 12.1046 20.1046 13 19 13H15C13.8954 13 13 12.1046 13 11V5Z" fill="#C5A880" fillOpacity="0.15" stroke="#1E2923" strokeWidth="1.5"/>
                    <path d="M13 17C13 15.8954 13.8954 15 15 15H19C20.1046 15 21 15.8954 21 17V19C21 20.1046 20.1046 21 19 21H15C13.8954 21 13 20.1046 13 19V17Z" stroke="#1E2923" strokeWidth="1.5"/>
                  </svg>
                ),
                title: "Organised Project Library",
                desc: "Keep every room analysis, suggestion history, and client project organised in a structured library — fully searchable and accessible across all your devices."
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="group bg-white border border-[#E5E2DB] rounded-sm p-7 hover:border-[#C5A880]/50 hover:shadow-[0_4px_24px_rgba(30,41,35,0.06)] transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-sm bg-[#F2F0EC] flex items-center justify-center mb-5 group-hover:bg-[#1E2923]/5 transition-colors">
                  {icon}
                </div>
                <h3 className="font-bold text-[#1E2923] mb-2.5 text-base">{title}</h3>
                <p className="text-sm text-[#4A554F] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────── */}
      <section id="how-it-works" className="py-24 px-6 md:px-10 bg-[#F2F0EC]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A880] mb-3">Process</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E2923] text-balance">
              From photo to insight in four steps
            </h2>
          </div>

          <div className="relative">
            {/* connector line desktop */}
            <div className="hidden lg:block absolute top-10 left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] h-px bg-[#E5E2DB]" aria-hidden="true" />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Upload Your Photo",
                  desc: "Drag and drop any room or design photograph — JPEG, PNG, or HEIC up to 20MB. Multiple images supported per project."
                },
                {
                  step: "02",
                  title: "AI Analyses the Space",
                  desc: "Our vision model scans for spatial relationships, colour palettes, material usage, lighting conditions, furniture proportion and style indicators."
                },
                {
                  step: "03",
                  title: "Receive Scored Insights",
                  desc: "A detailed 12-dimension scorecard surfaces strengths and opportunities, with benchmark comparisons against your selected design style."
                },
                {
                  step: "04",
                  title: "Act On Suggestions",
                  desc: "Review specific, prioritised design recommendations and AI-generated visual concepts — then share the report directly with your client."
                },
              ].map(({ step, title, desc }) => (
                <div key={step} className="relative flex flex-col gap-5">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    <div className="relative flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-[#1E2923] flex items-center justify-center z-10 relative">
                        <span className="text-[11px] font-bold text-[#FAF9F6]">{step}</span>
                      </div>
                    </div>
                    <h3 className="font-bold text-[#1E2923] text-base lg:mt-4">{title}</h3>
                  </div>
                  <p className="text-sm text-[#4A554F] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* visual timeline indicator */}
          <div className="mt-14 flex flex-col md:flex-row items-center justify-center gap-3 text-xs text-[#6B7280]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1E2923]" />
              Upload
            </div>
            <div className="w-12 h-px bg-[#C5A880]/40 hidden md:block" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#4A554F]" />
              Analysis
            </div>
            <div className="w-12 h-px bg-[#C5A880]/40 hidden md:block" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C5A880]" />
              Insights
            </div>
            <div className="w-12 h-px bg-[#C5A880]/40 hidden md:block" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1E2923]" />
              Action
            </div>
            <span className="ml-4 font-semibold text-[#1E2923]">All in under 60 seconds</span>
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          {/* trust badges */}
          <div className="text-center mb-16">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A880] mb-5">Trusted By Design Professionals</p>
            <div className="flex items-center justify-center flex-wrap gap-8 md:gap-12 opacity-60">
              {["IDCO", "BIDA", "NKBA", "ASID", "CIDA", "IDS"].map((org) => (
                <span key={org} className="text-lg font-extrabold tracking-widest text-[#4A554F]">{org}</span>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#9CA3AF]">Used by designers affiliated with leading industry organisations</p>
          </div>

          {/* testimonials */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "SpatiaAI cut our concept-to-client presentation time from three days to under two hours. The spatial analysis is genuinely insightful — it surfaces things I'd have only noticed after weeks of iteration.",
                author: "Miriam Halstead",
                role: "Principal Designer, Studio Halstead",
                initials: "MH",
              },
              {
                quote: "I was sceptical about AI understanding nuanced design language. But the aesthetic scoring is shockingly accurate. It gives me a vocabulary to have more precise conversations with my clients.",
                author: "James Toh",
                role: "Interior Architect, Toh + Partners",
                initials: "JT",
                featured: true,
              },
              {
                quote: "The multi-style exploration feature alone is worth the subscription. Being able to show a client their space interpreted through Japandi versus Contemporary is a game-changer for alignment.",
                author: "Clara Osei-Mensah",
                role: "Founder, Interiors by Clara",
                initials: "CO",
              },
            ].map(({ quote, author, role, initials, featured }) => (
              <div
                key={author}
                className={`relative rounded-sm p-7 border transition-all duration-200 ${
                  featured
                    ? "bg-[#1E2923] border-[#1E2923] shadow-[0_8px_32px_rgba(30,41,35,0.18)]"
                    : "bg-white border-[#E5E2DB] hover:border-[#C5A880]/40"
                }`}
              >
                {featured && (
                  <div className="absolute top-5 right-5">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <path d="M9 1.5L10.5 6.5H16L11.5 9.75L13 14.5L9 11.5L5 14.5L6.5 9.75L2 6.5H7.5L9 1.5Z" fill="#C5A880"/>
                    </svg>
                  </div>
                )}
                {/* quote mark */}
                <p className={`text-4xl font-serif leading-none mb-4 ${featured ? "text-[#C5A880]" : "text-[#C5A880]/60"}`}>&ldquo;</p>
                <p className={`text-sm leading-relaxed mb-6 ${featured ? "text-[#D1CFC9]" : "text-[#4A554F]"}`}>{quote}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-current/10">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${featured ? "bg-[#FAF9F6]/10 text-[#FAF9F6]" : "bg-[#F2F0EC] text-[#1E2923]"}`}>
                    {initials}
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${featured ? "text-[#FAF9F6]" : "text-[#1E2923]"}`}>{author}</p>
                    <p className={`text-xs mt-0.5 ${featured ? "text-[#9CA3A0]" : "text-[#6B7280]"}`}>{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* rating banner */}
          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 p-8 bg-[#F2F0EC] rounded-sm border border-[#E5E2DB]">
            <div className="text-center">
              <p className="text-4xl font-extrabold text-[#1E2923]">4.9<span className="text-[#C5A880]">/5</span></p>
              <div className="flex items-center gap-1 justify-center mt-1" aria-label="Rating: 4.9 out of 5 stars">
                {[1,2,3,4,5].map(s => <svg key={s} width="14" height="14" viewBox="0 0 14 14" fill="#C5A880" aria-hidden="true"><path d="M7 1L8.5 5.5H13L9.25 8.25L10.75 12.75L7 10L3.25 12.75L4.75 8.25L1 5.5H5.5L7 1Z"/></svg>)}
              </div>
              <p className="text-xs text-[#6B7280] mt-1">Average rating</p>
            </div>
            <div className="w-px h-16 bg-[#E5E2DB] hidden md:block" aria-hidden="true" />
            <div className="text-center">
              <p className="text-4xl font-extrabold text-[#1E2923]">2,400+</p>
              <p className="text-xs text-[#6B7280] mt-1">Designers on the waitlist</p>
            </div>
            <div className="w-px h-16 bg-[#E5E2DB] hidden md:block" aria-hidden="true" />
            <div className="text-center">
              <p className="text-4xl font-extrabold text-[#1E2923]">98%</p>
              <p className="text-xs text-[#6B7280] mt-1">Would recommend to a colleague</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WAITLIST / EARLY ACCESS ──────────────────────────── */}
      <section id="waitlist" className="py-24 px-6 md:px-10 bg-[#1E2923]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A880] mb-4">Early Access</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#FAF9F6] leading-tight text-balance mb-4">
            Be first to experience the future of design intelligence
          </h2>
          <p className="text-sm text-[#9CA3A0] leading-relaxed mb-10 max-w-lg mx-auto">
            Join 2,400+ interior designers already on the waitlist. Early access members receive 3 months free plus priority onboarding and a locked-in founding member rate.
          </p>

          <form
            action="#"
            method="post"
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            aria-label="Early access waitlist signup form"
          >
            <label htmlFor="waitlist-email" className="sr-only">Email address</label>
            <input
              id="waitlist-email"
              type="email"
              name="email"
              required
              placeholder="your@studio.com"
              className="flex-1 bg-[#FAF9F6]/8 border border-[#FAF9F6]/15 text-[#FAF9F6] placeholder-[#9CA3A0] text-sm px-4 py-3.5 rounded-sm focus:outline-none focus:border-[#C5A880]/60 transition-colors"
            />
            <button
              type="submit"
              className="bg-[#C5A880] hover:bg-[#b8966d] text-[#1E2923] font-bold text-sm px-7 py-3.5 rounded-sm transition-colors whitespace-nowrap"
            >
              Get Early Access
            </button>
          </form>

          <p className="mt-4 text-xs text-[#6B7280]">No credit card required. Cancel anytime. GDPR compliant.</p>

          <div className="mt-12 grid grid-cols-3 gap-6 pt-10 border-t border-[#FAF9F6]/10">
            {[
              { label: "3 months free", sub: "For founding members" },
              { label: "Locked pricing", sub: "Rate never increases" },
              { label: "Priority support", sub: "Dedicated onboarding" },
            ].map(({ label, sub }) => (
              <div key={label} className="text-center">
                <p className="text-sm font-bold text-[#FAF9F6]">{label}</p>
                <p className="text-xs text-[#6B7280] mt-1">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ─────────────────────────────────────────── */}
      <section id="pricing" className="py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A880] mb-3">Pricing</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E2923] text-balance">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-sm text-[#4A554F] max-w-sm mx-auto">
              All plans include full feature access. Upgrade or cancel any time.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                name: "Starter",
                price: "$29",
                period: "/month",
                desc: "For independent designers beginning their AI journey",
                features: ["20 room analyses / month", "12-dimension scorecard", "AI design suggestions", "PDF export reports", "Email support"],
                cta: "Get Started",
                featured: false,
              },
              {
                name: "Professional",
                price: "$69",
                period: "/month",
                desc: "For active studios handling multiple clients",
                features: ["Unlimited analyses", "Everything in Starter", "Multi-style exploration", "Client presentation mode", "Priority support", "Project library (unlimited)"],
                cta: "Start Free Trial",
                featured: true,
                badge: "Most Popular",
              },
              {
                name: "Studio",
                price: "$149",
                period: "/month",
                desc: "For larger teams and design practices",
                features: ["Everything in Professional", "5 team member seats", "White-label reports", "API access (beta)", "Dedicated account manager", "Custom integrations"],
                cta: "Contact Us",
                featured: false,
              },
            ].map(({ name, price, period, desc, features, cta, featured, badge }) => (
              <div
                key={name}
                className={`relative rounded-sm p-8 border flex flex-col gap-6 ${
                  featured
                    ? "bg-[#1E2923] border-[#1E2923] shadow-[0_12px_40px_rgba(30,41,35,0.16)]"
                    : "bg-white border-[#E5E2DB]"
                }`}
              >
                {badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C5A880] text-[#1E2923] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">{badge}</div>
                )}
                <div>
                  <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${featured ? "text-[#C5A880]" : "text-[#4A554F]"}`}>{name}</p>
                  <div className="flex items-end gap-1 mb-2">
                    <span className={`text-4xl font-extrabold ${featured ? "text-[#FAF9F6]" : "text-[#1E2923]"}`}>{price}</span>
                    <span className={`text-sm mb-1.5 ${featured ? "text-[#9CA3A0]" : "text-[#6B7280]"}`}>{period}</span>
                  </div>
                  <p className={`text-xs leading-relaxed ${featured ? "text-[#9CA3A0]" : "text-[#6B7280]"}`}>{desc}</p>
                </div>
                <ul className="space-y-3 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                        <circle cx="7.5" cy="7.5" r="6" fill={featured ? "#C5A880" : "#1E2923"} fillOpacity="0.15"/>
                        <path d="M4.5 7.5L6.5 9.5L10.5 5.5" stroke={featured ? "#C5A880" : "#1E2923"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span className={featured ? "text-[#D1CFC9]" : "text-[#4A554F]"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#waitlist"
                  className={`block text-center text-sm font-bold px-6 py-3.5 rounded-sm transition-colors ${
                    featured
                      ? "bg-[#C5A880] hover:bg-[#b8966d] text-[#1E2923]"
                      : "border border-[#1E2923] text-[#1E2923] hover:bg-[#1E2923] hover:text-[#FAF9F6]"
                  }`}
                >
                  {cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────── */}
      <section id="faq" className="py-24 px-6 md:px-10 bg-[#F2F0EC]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A880] mb-3">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E2923] text-balance">
              Common questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "What types of photos does SpatiaAI accept?",
                a: "SpatiaAI works with any interior room photograph in JPEG, PNG, or HEIC format up to 20MB per image. For best results, use well-lit photos taken from a corner or door perspective. Professional and smartphone photos both work well."
              },
              {
                q: "How accurate is the aesthetic analysis?",
                a: "Our AI model has been trained on a curated dataset of over 500,000 professionally assessed interior photographs, validated by a panel of qualified interior designers. In blind tests, the model's aesthetic scores align with professional consensus 94% of the time."
              },
              {
                q: "Can I white-label the reports for my clients?",
                a: "Yes — white-label reports are available on the Studio plan. You can add your studio's logo, colour palette, and contact details to all exported insight reports, ensuring a seamless branded experience for your clients."
              },
              {
                q: "Is my project data secure and confidential?",
                a: "Absolutely. All uploaded photos and generated insights are encrypted at rest and in transit. Your data is never used to train our models without explicit consent, and you retain full ownership of all uploaded images and generated content."
              },
              {
                q: "Does it work for commercial and residential projects?",
                a: "Yes. SpatiaAI performs well across residential rooms, commercial fit-outs, hospitality interiors, and retail environments. The AI adapts its scoring benchmarks based on the detected space type and your selected design brief."
              },
              {
                q: "What happens after the early access period ends?",
                a: "Early access members are automatically migrated to their chosen plan at the locked-in founding member rate — which is guaranteed never to increase for the lifetime of your subscription. You will receive 30 days notice before any billing begins."
              },
            ].map(({ q, a }, i) => (
              <details
                key={i}
                className="group bg-white border border-[#E5E2DB] rounded-sm overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none select-none hover:bg-[#FAF9F6] transition-colors">
                  <span className="font-semibold text-[#1E2923] text-sm">{q}</span>
                  <span className="w-6 h-6 flex-shrink-0 rounded-full border border-[#E5E2DB] flex items-center justify-center group-open:bg-[#1E2923] group-open:border-[#1E2923] transition-colors" aria-hidden="true">
                    <svg className="group-open:rotate-45 transition-transform duration-200" width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M5 2V8M2 5H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="group-open:stroke-[#FAF9F6]"/>
                    </svg>
                  </span>
                </summary>
                <div className="px-6 pb-6 pt-1">
                  <p className="text-sm text-[#4A554F] leading-relaxed">{a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA BANNER ────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10 border-t border-[#E5E2DB]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E2923] leading-tight text-balance mb-4">
            Ready to elevate your design practice?
          </h2>
          <p className="text-sm text-[#4A554F] leading-relaxed mb-8 max-w-xl mx-auto">
            Join thousands of forward-thinking interior designers already securing their early access spot. No commitment, no credit card — just smarter design.
          </p>
          <a
            href="#waitlist"
            className="inline-flex items-center gap-2 bg-[#1E2923] text-[#FAF9F6] font-bold px-10 py-4 rounded-sm hover:bg-[#2d3e37] transition-colors text-sm"
          >
            Join the Waitlist Today
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2.5 7H11.5M7.5 3L11.5 7L7.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer className="bg-[#1E2923] text-[#9CA3A0] py-14 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-10 pb-10 border-b border-[#FAF9F6]/10">
            {/* brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center justify-center w-8 h-8 bg-[#FAF9F6]/10 rounded-sm">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <rect x="2" y="2" width="5" height="5" fill="#C5A880" />
                    <rect x="9" y="2" width="5" height="5" fill="#FAF9F6" opacity="0.4" />
                    <rect x="2" y="9" width="5" height="5" fill="#FAF9F6" opacity="0.4" />
                    <rect x="9" y="9" width="5" height="5" fill="#C5A880" opacity="0.5" />
                  </svg>
                </span>
                <span className="font-bold text-sm text-[#FAF9F6]">Spatia<span className="text-[#C5A880]">AI</span></span>
              </div>
              <p className="text-xs leading-relaxed max-w-xs">
                AI-powered design intelligence for interior design professionals. Transform spatial concepts into refined realities.
              </p>
            </div>

            {/* product */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#FAF9F6]/40 mb-4">Product</p>
              <ul className="space-y-3 text-sm">
                {["Features", "How it Works", "Pricing", "Changelog"].map(l => (
                  <li key={l}><a href="#" className="hover:text-[#FAF9F6] transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* company */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#FAF9F6]/40 mb-4">Company</p>
              <ul className="space-y-3 text-sm">
                {["About", "Blog", "Careers", "Contact"].map(l => (
                  <li key={l}><a href="#" className="hover:text-[#FAF9F6] transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* legal */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#FAF9F6]/40 mb-4">Legal</p>
              <ul className="space-y-3 text-sm">
                {["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"].map(l => (
                  <li key={l}><a href="#" className="hover:text-[#FAF9F6] transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <p>&copy; {new Date().getFullYear()} SpatiaAI. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#" className="hover:text-[#FAF9F6] transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-[#FAF9F6] transition-colors">Instagram</a>
              <a href="#" className="hover:text-[#FAF9F6] transition-colors">Twitter / X</a>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
