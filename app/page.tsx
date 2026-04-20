import Link from "next/link";

export default function AaghazWebsite() {
  return (
    <div className="min-h-screen bg-[#F5E8D8] text-black">

      {/* Navbar */}
      <header className="flex justify-between items-center px-6 py-5">
        <h1 className="text-3xl font-extrabold tracking-wide">AAGHAZ</h1>
        <a
          href="#contact"
          className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-3 rounded-full font-semibold shadow-sm"
        >
          Book Trial
        </a>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-xl md:text-2xl font-semibold uppercase tracking-wider text-orange-500">
            Learning Basic, Everyday Urdu
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl font-extrabold leading-tight">
            Helping your child stay connected to their language and roots.
          </h2>

          <p className="mt-6 text-lg text-slate-700 max-w-xl leading-8">
            Fun and interactive Urdu classes for kids through stories, visuals,
            games, and engaging weekly live sessions.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-orange-400 hover:bg-orange-500 text-white px-7 py-3 rounded-full font-semibold shadow-sm"
            >
              Start Free Trial
            </a>

            <a
              href="#programs"
              className="bg-white px-7 py-3 rounded-full font-semibold border border-black/10"
            >
              Explore Classes
            </a>
          </div>

          <div className="mt-8 space-y-2">
            <p className="text-green-700 font-semibold">
              Free trial for first 10 to 15 students only
            </p>
            <p className="text-red-500 font-semibold">
              Limited spots available
            </p>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute -top-10 -left-6 w-28 h-28 bg-orange-400 rounded-[40%] opacity-90"></div>
          <div className="absolute top-10 right-0 w-24 h-24 bg-sky-200 rounded-full"></div>
          <div className="absolute bottom-0 left-10 w-24 h-24 bg-teal-200 rounded-full"></div>

          <div className="relative z-10 bg-white/70 backdrop-blur rounded-[32px] shadow-lg p-8 max-w-md border border-black/5">
            <div className="text-6xl text-center mb-4">📚🧒✨</div>
            <h3 className="text-3xl font-bold text-center">Fun Learning Sessions</h3>
            <p className="text-center text-slate-700 mt-4 leading-7">
              Live interactive group classes with visual and conversational learning
            </p>

            <div className="mt-6 space-y-3">
              <div className="bg-[#F5E8D8] rounded-2xl px-4 py-3">✔ Live, interactive group sessions</div>
              <div className="bg-[#F5E8D8] rounded-2xl px-4 py-3">✔ Visual and conversational learning</div>
              <div className="bg-[#F5E8D8] rounded-2xl px-4 py-3">✔ Structured, child friendly lessons</div>
              <div className="bg-[#F5E8D8] rounded-2xl px-4 py-3">✔ Warm and engaging teaching style</div>
            </div>
          </div>
        </div>
      </section>

      {/* Classes */}
      <section id="programs" className="px-6 py-16">
  <h3 className="text-4xl font-bold text-center">Our Programs</h3>
  <p className="text-center text-slate-700 mt-3 max-w-2xl mx-auto">
    Choose the program that suits your child
  </p>

  <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">

    <Link href="/classes" className="block">
      <div className="bg-white rounded-[32px] p-10 shadow-sm border border-black/5 hover:shadow-md transition text-center">
        <div className="text-5xl mb-4">📚</div>
        <h4 className="text-3xl font-bold">Regular Classes</h4>
        <p className="mt-4 text-slate-700">
          Weekly Urdu learning through fun and structured sessions
        </p>
      </div>
    </Link>

    <Link href="/summer-camp" className="block">
      <div className="bg-white rounded-[32px] p-10 shadow-sm border border-black/5 hover:shadow-md transition text-center">
        <div className="text-5xl mb-4">☀️</div>
        <h4 className="text-3xl font-bold">Urdu Summer Camp</h4>
        <p className="mt-4 text-slate-700">
          A special seasonal program with immersive learning
        </p>
      </div>
    </Link>

  </div>
</section>
      {/* Testimonials */}
      <section className="px-6 py-16">
        <h3 className="text-4xl font-bold text-center">What Parents Say</h3>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="bg-white rounded-[28px] p-6 shadow-sm border border-black/5">
            <div className="text-3xl mb-3">⭐</div>
            <p className="text-slate-700 leading-7">
              “My child looks forward to class every week.”
            </p>
          </div>

          <div className="bg-white rounded-[28px] p-6 shadow-sm border border-black/5">
            <div className="text-3xl mb-3">💬</div>
            <p className="text-slate-700 leading-7">
              “Very interactive and easy for kids to enjoy.”
            </p>
          </div>

          <div className="bg-white rounded-[28px] p-6 shadow-sm border border-black/5">
            <div className="text-3xl mb-3">🌱</div>
            <p className="text-slate-700 leading-7">
              “We noticed more confidence in Urdu at home.”
            </p>
          </div>
        </div>
      </section>

      {/* Instructor placeholder */}
      <section className="px-6 py-10">
        <div className="max-w-3xl mx-auto bg-white rounded-[32px] p-8 shadow-sm border border-black/5 text-center">
          <div className="text-4xl mb-3">👩‍🏫</div>
          <h3 className="text-3xl font-bold">Meet Your Instructors</h3>
          <p className="mt-4 text-slate-700 leading-7">
            Instructor profiles will be added soon. Each class will be delivered in a warm,
            structured, and child friendly way.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-16">
        <div className="max-w-3xl mx-auto bg-orange-400 rounded-[36px] p-10 text-center text-white">
          <h3 className="text-4xl font-bold">Get Started</h3>
          <p className="mt-4 text-lg">
            Message on WhatsApp to book a trial class
          </p>

          <a
            href="https://wa.me/923322451745"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-white text-orange-500 px-8 py-3 rounded-full font-bold"
          >
            Chat on WhatsApp
          </a>

          <p className="mt-6 text-white/90">
            juweria.n.khan@gmail.com
          </p>
        </div>
      </section>
    </div>
  );
}