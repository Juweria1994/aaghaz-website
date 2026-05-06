import Link from "next/link";

export default function ClassesPage() {
  return (
    <main className="min-h-screen bg-[#F5E8D8] text-black px-6 py-8">
      <header className="flex justify-between items-center">
        <Link href="/">
          <img src="/aaghaz-logo.png" alt="AAGHAZ Logo" className="w-40" />
        </Link>

        <Link
          href="/"
          className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold shadow-sm"
        >
          Back Home
        </Link>
      </header>

      <section className="max-w-6xl mx-auto py-14 text-center">
        <p className="text-orange-500 font-bold uppercase tracking-wider">
          Regular Urdu Classes
        </p>

        <h1 className="mt-4 text-4xl md:text-6xl font-extrabold leading-tight">
          Choose the right program for your learner
        </h1>

        <p className="mt-5 text-lg text-slate-700 max-w-2xl mx-auto leading-8">
          Age based Urdu classes designed to build speaking confidence first,
          then gradually support reading, writing, and deeper understanding.
        </p>

        <div className="mt-12 grid md:grid-cols-4 gap-6">
          <Link
            href="/classes/4-6"
            className="bg-white rounded-3xl shadow-md p-5 hover:shadow-xl transition block"
          >
            <img
              src="/images/little-learners.png"
              alt="Little Learners"
              className="w-full rounded-2xl mb-5"
            />

            <p className="text-orange-500 font-bold">Ages 4 to 6</p>
            <h2 className="mt-2 text-xl font-extrabold">Little Learners</h2>

            <p className="mt-3 text-sm text-slate-600 leading-6">
              Fun exposure to Urdu through sounds, poems, stories, and movement.
            </p>
          </Link>

          <Link
            href="/classes/7-10"
            className="bg-white rounded-3xl shadow-md p-5 hover:shadow-xl transition block"
          >
            <img
              src="/images/growing-speakers.png"
              alt="Growing Speakers"
              className="w-full rounded-2xl mb-5"
            />

            <p className="text-orange-500 font-bold">Ages 7 to 10</p>
            <h2 className="mt-2 text-xl font-extrabold">Growing Speakers</h2>

            <p className="mt-3 text-sm text-slate-600 leading-6">
              Speaking focused lessons with sentence building, role play, and storytelling.
            </p>
          </Link>

          <Link
            href="/classes/11-14"
            className="bg-white rounded-3xl shadow-md p-5 hover:shadow-xl transition block"
          >
            <img
              src="/images/confident-communicators.png"
              alt="Confident Communicators"
              className="w-full rounded-2xl mb-5"
            />

            <p className="text-orange-500 font-bold">Ages 11 to 14</p>
            <h2 className="mt-2 text-xl font-extrabold">
              Confident Communicators
            </h2>

            <p className="mt-3 text-sm text-slate-600 leading-6">
              Structured speaking with early reading, writing, and comprehension.
            </p>
          </Link>

          <Link
            href="/classes/advanced"
            className="bg-[#fff7ef] border-2 border-orange-300 rounded-3xl shadow-md p-5 hover:shadow-xl transition block"
          >
            <img
              src="/images/advanced-program.png"
              alt="Advanced Urdu Program"
              className="w-full rounded-2xl mb-5"
            />

            <p className="text-orange-500 font-bold">Teens & Adults</p>
            <h2 className="mt-2 text-xl font-extrabold">
              Advanced Urdu Program
            </h2>

            <p className="mt-3 text-sm text-slate-600 leading-6">
              A premium structured program for reading, writing, comprehension, and fluency.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}