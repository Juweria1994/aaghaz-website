import Link from "next/link";

export default function SummerCamp() {
  return (
    <div className="min-h-screen bg-[#F5E8D8] text-black px-6 py-10">
      <div className="max-w-5xl mx-auto">

        <Link href="/" className="text-orange-500 font-semibold">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold mt-6 text-center">
          Urdu Summer Camp
        </h1>

        <p className="text-center text-slate-700 mt-4 max-w-2xl mx-auto">
          A fun and immersive Urdu learning experience designed to keep children
          engaged during the summer through stories, activities, and conversation.
        </p>

        <div className="mt-10 bg-white rounded-3xl p-8 shadow-sm">

          <h2 className="text-2xl font-bold">What to Expect</h2>

          <ul className="mt-5 space-y-3 text-slate-700">
            <li>✔ Interactive speaking sessions</li>
            <li>✔ Storytelling and vocabulary building</li>
            <li>✔ Games and creative activities</li>
            <li>✔ Confidence building in Urdu</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8">Details</h2>

          <p className="mt-4 text-slate-700">
            Duration: 3 to 4 weeks
          </p>
          <p className="text-slate-700">Small group sessions</p>
          <p className="text-slate-700">Flexible timings</p>

          <a
            href="https://wa.me/923322451745"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-orange-400 text-white px-8 py-3 rounded-full font-bold"
          >
            Enquire on WhatsApp
          </a>

        </div>

      </div>
    </div>
  );
}