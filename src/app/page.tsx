const features = [
  {
    number: "01",
    title: "إعلانات بالذكاء الاصطناعي",
    description: "أنشئ وصفًا إعلانيًا احترافيًا لسيارتك خلال ثوانٍ.",
  },
  {
    number: "02",
    title: "تصاميم جاهزة",
    description: "حوّل صور السيارات إلى تصاميم مناسبة لمنصات التواصل.",
  },
  {
    number: "03",
    title: "تعاون أسهل",
    description: "اربط المعارض بالمسوقين ونظّم العمل من مكان واحد.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-2xl font-black text-brand-dark">
            سوّقها <span className="text-lime-600">صح.</span>
          </a>

          <nav className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features">مميزات المنصة</a>
            <a href="#roles">لمن صُممت؟</a>
          </nav>

          <a
            href="#roles"
            className="rounded-xl bg-brand-dark px-5 py-3 text-sm font-bold text-white"
          >
            ابدأ الآن
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-brand-dark px-6 py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="mb-6 inline-block rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-2 text-sm text-lime-300">
              مستقبل تسويق السيارات يبدأ هنا
            </span>

            <h1 className="text-4xl font-black leading-tight md:text-6xl">
              سيارتك تستاهل
              <br />
              <span className="text-lime-400">تسويق صح.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-9 text-slate-300">
              منصة تجمع المعارض والمسوقين في مكان واحد.
              أنشئ إعلاناتك، صمّم عروضك، ونظّم أعمالك
              بطريقة أسهل وأذكى.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#roles"
                className="rounded-xl bg-lime-400 px-7 py-4 font-bold text-brand-dark transition hover:bg-lime-300"
              >
                اكتشف المنصة
              </a>

              <a
                href="#features"
                className="rounded-xl border border-white/20 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                تعرّف على المميزات
              </a>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" />
      </section>

      <section id="roles" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold text-lime-700">مساحة عمل تناسبك</p>
            <h2 className="mt-3 text-3xl font-black text-brand-dark md:text-4xl">
              أنت معرض أو مسوق؟
            </h2>
            <p className="mt-4 text-slate-500">
              مهما كان دورك في عالم السيارات، مكانك معنا.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-9 shadow-sm">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-100 text-2xl">
                🏢
              </div>
              <h3 className="text-2xl font-black">للمعارض</h3>
              <p className="mt-4 leading-8 text-slate-500">
                أدر سيارات معرضك، جهّز إعلاناتك، وتعاون مع المسوقين
                للوصول إلى عملاء أكثر.
              </p>
              <a href="#features" className="mt-7 inline-block font-bold text-lime-700">
                اكتشف المميزات ←
              </a>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-9 shadow-sm">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
                📱
              </div>
              <h3 className="text-2xl font-black">للمسوقين</h3>
              <p className="mt-4 leading-8 text-slate-500">
                نظّم سياراتك وعملاءك، أنشئ محتوى إعلانيًا،
                وتعاون مع المعارض بسهولة.
              </p>
              <a href="#features" className="mt-7 inline-block font-bold text-lime-700">
                اكتشف المميزات ←
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-slate-100 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="font-bold text-lime-700">كل شيء في مكان واحد</p>
            <h2 className="mt-3 text-3xl font-black text-brand-dark">
              أدوات تساعدك تبيع بذكاء
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="rounded-3xl bg-white p-8"
              >
                <span className="text-sm font-black text-lime-600">
                  {feature.number}
                </span>
                <h3 className="mt-5 text-xl font-black text-brand-dark">
                  {feature.title}
                </h3>
                <p className="mt-4 leading-8 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-brand-dark px-6 py-10 text-center text-sm text-slate-400">
        <p className="text-xl font-black text-white">
          سوّقها <span className="text-lime-400">صح.</span>
        </p>
        <p className="mt-3">سيارتك تستاهل تسويق صح.</p>
        <p className="mt-5">© 2026 سوّقها صح. جميع الحقوق محفوظة.</p>
      </footer>
    </main>
  );
}
