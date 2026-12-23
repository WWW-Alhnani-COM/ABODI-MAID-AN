const features = [
  { number: "01", title: "ابدأ من وصفك", description: "حوّل فكرتك إلى نموذج موقع أولي بمساعدة الذكاء الاصطناعي." },
  { number: "02", title: "خصّص التجربة", description: "انطلق من قوالب جاهزة، ثم طوّر الواجهة بما يناسب مشروعك." },
  { number: "03", title: "اختبر وشارك", description: "عاين التصميم على مختلف الشاشات وشارك رابطاً تجريبياً." }
];
export default function Home() {
  return <main className="relative min-h-screen overflow-hidden">
    <div aria-hidden="true" className="grid-glow pointer-events-none absolute inset-x-0 top-0 h-[760px]" />
    <div aria-hidden="true" className="hero-orb pointer-events-none absolute -top-56 left-1/2 h-[620px] w-[820px] -translate-x-1/2" />
    <header className="container relative z-10 flex h-20 items-center justify-between border-b border-white/10">
      <a href="#top" className="flex items-center gap-3" aria-label="ميدان عبودي - الرئيسية">
        <span className="grid size-10 place-items-center rounded-xl bg-[#147bff] text-lg font-black text-white shadow-[0_0_30px_rgba(20,123,255,.3)]">م</span>
        <span><span className="block text-sm font-bold">ميدان عبودي</span><span className="block text-[10px] tracking-[0.22em] text-slate-400" dir="ltr">ABODI MAIDAN</span></span>
      </a>
      <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex"><a href="#features" className="hover:text-white">المميزات</a><a href="#workflow" className="hover:text-white">كيف يعمل</a></nav>
      <div className="flex items-center gap-3"><a href="/login" className="rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold transition hover:border-blue-400/60 hover:bg-blue-500/10">تسجيل الدخول</a><a href="#start" className="rounded-lg bg-[#147bff] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#328dff]">ابدأ الآن</a></div>
    </header>
    <section id="top" className="container relative z-10 flex min-h-[660px] flex-col items-center justify-center py-24 text-center">
      <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-xs text-blue-200"><span className="size-1.5 rounded-full bg-blue-400" />مساحة واحدة لأفكار ويب بلا حدود</div>
      <h1 className="max-w-4xl text-4xl leading-[1.35] font-black tracking-tight sm:text-6xl sm:leading-[1.25]">فكرتك تستحق أن<span className="block bg-gradient-to-l from-[#65adff] via-[#2685ff] to-[#147bff] bg-clip-text text-transparent">تُرى وتُجرّب</span></h1>
      <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">أنشئ نماذج مواقع، اختبر واجهاتك، وجرّب أفكارك الرقمية في بيئة مخصصة للتصميم والتطوير والمحاكاة.</p>
      <div id="start" className="mt-10 flex flex-col items-center gap-3 sm:flex-row"><a href="/login" className="rounded-xl bg-[#147bff] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_40px_rgba(20,123,255,.25)] transition hover:bg-[#328dff]">ابدأ الآن</a><a href="#features" className="rounded-xl border border-white/10 px-7 py-3.5 text-sm text-slate-300 transition hover:border-blue-400/30 hover:bg-blue-500/5">اكتشف المنصة</a><span className="rounded-xl border border-white/10 px-7 py-3.5 text-sm text-slate-400">الإطلاق قيد التحضير</span></div>
      <div className="mt-20 w-full max-w-4xl rounded-2xl border border-white/10 bg-[#0b1423]/90 p-3 text-right shadow-2xl shadow-blue-950/30 backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/10 px-3 pb-3" dir="ltr"><span className="size-2.5 rounded-full bg-[#ff6b6b]" /><span className="size-2.5 rounded-full bg-[#f6c85f]" /><span className="size-2.5 rounded-full bg-[#55c58b]" /><span className="mr-3 rounded-md bg-white/[0.04] px-4 py-1 text-[10px] text-slate-500">workspace.abodi.maidan</span></div>
        <div className="grid gap-3 p-3 sm:grid-cols-[1fr_1.7fr] sm:p-5">
          <div className="rounded-xl border border-white/8 bg-white/[0.025] p-4"><div className="mb-4 text-xs font-bold text-slate-300">مساحة مشاريعك</div><div className="space-y-2">{["متجر إلكتروني تجريبي","موقع شركة تقنية","لوحة تحكم تفاعلية"].map((item,index)=><div key={item} className={`rounded-lg border p-3 text-xs ${index===0?"border-blue-400/30 bg-blue-500/10 text-blue-200":"border-white/5 text-slate-500"}`}>{item}</div>)}</div></div>
          <div className="flex min-h-52 flex-col justify-between rounded-xl border border-white/8 bg-gradient-to-br from-[#142b49] to-[#0c1728] p-5"><div><div className="text-[10px] text-blue-300">معاينة المشروع</div><div className="mt-3 text-xl font-black">مساحة إبداعك تبدأ هنا</div><p className="mt-2 max-w-sm text-xs leading-6 text-slate-400">أنشئ، عدّل، اختبر، وشارك نموذجك الأولي من مكان واحد.</p></div><div className="mt-7 flex gap-2"><span className="h-2 w-16 rounded-full bg-blue-500/70"/><span className="h-2 w-10 rounded-full bg-white/10"/><span className="h-2 w-20 rounded-full bg-white/10"/></div></div>
        </div>
      </div>
    </section>
    <section id="features" className="container relative z-10 py-20">
      <div className="mb-12 max-w-xl"><p className="text-xs font-bold tracking-widest text-blue-400">إمكانات المنصة</p><h2 className="mt-4 text-3xl font-black sm:text-4xl">من الفكرة إلى النموذج</h2><p className="mt-4 text-sm leading-7 text-slate-400">مسار واضح يساعدك على اختبار تجربة موقعك قبل الانتقال إلى التنفيذ الفعلي.</p></div>
      <div className="grid gap-4 md:grid-cols-3">{features.map(feature=><article key={feature.number} className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:border-blue-400/30"><span className="text-xs font-bold text-blue-400">{feature.number}</span><h3 className="mt-8 text-lg font-bold">{feature.title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{feature.description}</p></article>)}</div>
    </section>
    <section id="workflow" className="container relative z-10 py-16"><div className="rounded-3xl border border-blue-400/15 bg-gradient-to-l from-blue-500/[0.10] to-white/[0.02] p-8 sm:p-12"><p className="text-xs font-bold tracking-widest text-blue-300">ABODI MAIDAN</p><h2 className="mt-4 max-w-2xl text-2xl leading-relaxed font-black sm:text-3xl">بيئة تجريبية تجمع التصميم والتطوير والاختبار.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">هذه هي نقطة البداية. ستُبنى أدوات الإنشاء والتحرير والمحاكاة تدريجياً وفق مراحل واضحة وقابلة للاختبار.</p></div></section>
    <footer className="container relative z-10 mt-12 flex flex-col gap-3 border-t border-white/10 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} ABODI MAIDAN</span><span>مساحة لبناء الأفكار وتجربتها.</span></footer>
  </main>;
}
