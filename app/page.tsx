export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5E8D8] text-black">

      {/* HEADER */}
      <header className="flex justify-between items-center px-6 py-5">
        <img src="/aaghaz-logo.png" alt="AAGHAZ Logo" className="w-64" />

              </header>
{/* HERO SECTION */}
<section className="relative overflow-hidden px-6 md:px-12 lg:px-20 pt-8 pb-16 md:pb-24 grid md:grid-cols-2 gap-12 items-center">

  {/* LEFT SIDE */}
  <div className="relative z-10 max-w-2xl">
    <p className="text-orange-500 font-bold uppercase tracking-wider text-sm md:text-base">
      Learning Basic, Everyday Urdu
    </p>

    <h1 className="mt-4 text-4xl md:text-6xl font-extrabold leading-tight">
      Helping your child stay connected to their language and roots.
    </h1>

    <p className="mt-6 text-lg text-slate-700 max-w-xl leading-8">
      Fun and interactive Urdu classes for kids through stories, visuals,
      games, and engaging weekly live sessions.
    </p>

    <div className="mt-8 flex flex-wrap gap-4">
      <a
        href="https://wa.me/923322451745"
        target="_blank"
        className="bg-orange-500 text-white px-7 py-3 rounded-full font-bold shadow-md hover:bg-orange-600 transition"
      >
        Start Free Trial
      </a>

      <a
        href="#programs"
        className="bg-white text-black px-7 py-3 rounded-full font-bold shadow-sm hover:shadow-md transition"
      >
        Explore Classes
      </a>
    </div>

    <p className="mt-5 text-sm text-green-700 font-semibold">
      Free trial for first class • 10% sibling discount
    </p>
  </div>

  {/* RIGHT SIDE IMAGE + CARD BELOW */}
<div className="relative flex flex-col items-center md:items-end gap-6">

  {/* HERO IMAGE */}
  <img
    src="/images/hero-urdu-learning.png"
    alt="Urdu learning illustration"
    className="w-full max-w-lg rounded-[24px]"
  />

  {/* CARD BELOW IMAGE */}
  <div className="bg-white rounded-3xl shadow-xl p-6 w-full max-w-lg">

    <div className="text-2xl">📚 👦 ✨</div>

    <h3 className="mt-3 font-bold text-lg">
      Fun Learning Sessions
    </h3>

    <p className="mt-2 text-sm text-slate-600">
      Live interactive group classes with visual and conversational learning
    </p>

    <div className="mt-4 space-y-2 text-sm">
      <div className="bg-[#F5E8D8] px-3 py-2 rounded-full">✓ Live interactive group sessions</div>
      <div className="bg-[#F5E8D8] px-3 py-2 rounded-full">✓ Visual and conversational learning</div>
      <div className="bg-[#F5E8D8] px-3 py-2 rounded-full">✓ Structured, child friendly lessons</div>
      <div className="bg-[#F5E8D8] px-3 py-2 rounded-full">✓ Warm and engaging teaching style</div>
    </div>

  </div>

</div>

  {/* BACKGROUND SHAPES */}
  <div className="absolute top-20 right-[48%] w-20 h-20 bg-orange-400 rounded-3xl opacity-80"></div>
  <div className="absolute top-36 right-10 w-20 h-20 bg-sky-200 rounded-full opacity-80"></div>
  <div className="absolute bottom-10 right-[42%] w-20 h-20 bg-teal-300 rounded-full opacity-80"></div>

</section>

      {/* PROGRAMS SECTION */}
      <section id="programs" className="px-6 py-16 text-center">
  <h2 className="text-3xl font-extrabold">Our Programs</h2>

  <p className="mt-2 text-slate-600">
    Choose the program that suits your child
  </p>

<div className="mt-10 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">

    <a
      href="/classes"
      className="bg-white rounded-3xl shadow-md p-8 hover:shadow-xl transition"
    >
      <img
        src="/images/regular-classes.png"
        alt="Regular Urdu Classes"
        className="w-full rounded-2xl mb-6"
      />

      <h3 className="text-xl font-extrabold text-center">Regular Classes</h3>

      <p className="mt-2 text-slate-600 text-sm text-center">
        Weekly Urdu learning through fun and structured sessions.
      </p>
    </a>

    <a
      href="/summer-camp"
     className="bg-white rounded-3xl shadow-md p-8 hover:shadow-xl transition"
    >
      <img
        src="/images/summer-camp.png"
        alt="Urdu Summer Camp"
        className="w-full rounded-2xl mb-6"
      />

      <h3 className="text-xl font-extrabold text-center">Urdu Summer Camp</h3>

      <p className="mt-2 text-slate-600 text-sm text-center">
        A fun seasonal program with immersive learning and speaking practice.
      </p>
    </a>

  </div>
</section>
    </main>
  );
}
