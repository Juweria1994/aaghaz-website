import Link from "next/link";

export default function ClassElevenToFourteen() {
  return (
    <div className="min-h-screen bg-[#F5E8D8] text-black px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="text-orange-500 font-semibold">
          ← Back to Home
        </Link>

        <div className="grid md:grid-cols-2 gap-10 mt-6 items-start">
          <div className="bg-white rounded-[28px] p-8 shadow-sm border border-black/5">
            <div className="text-6xl text-center mb-4">✍️📘</div>
            <h1 className="text-4xl font-bold text-center">Ages 11 to 14</h1>
            <p className="text-center text-slate-700 mt-4 text-lg">
              Structured Urdu Learning
            </p>
          </div>

          <div className="bg-white rounded-[28px] p-8 shadow-sm border border-black/5">
            <h2 className="text-3xl font-bold">Class Details</h2>

            <div className="mt-6 space-y-4 text-slate-700 leading-8">
              <p><strong>Focus:</strong> Speaking fluency, reading confidence, writing practice, and stronger vocabulary</p>
              <p><strong>Learning Style:</strong> Structured lessons, speaking practice, reading tasks, and guided writing</p>
              <p><strong>Class Days:</strong> Saturdays and Sundays</p>
              <p><strong>Duration:</strong> 30 mins for 2 kids | 45 mins for 3 to 4 kids</p>
              <p><strong>Monthly Fee:</strong> $64 | £48 | $88 CAD</p>
              <p><strong>Sibling Discount:</strong> 10% off</p>
              <p><strong>Trial Offer:</strong> Free for the first 10 to 15 students only</p>
            </div>

            <a
              href="https://wa.me/923322451745"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 bg-orange-400 text-white px-8 py-3 rounded-full font-bold"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}