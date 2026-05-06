import Link from "next/link";

export default function SummerCamp() {
  return (
    <div className="min-h-screen bg-[#F5E8D8] px-6 py-10 text-black">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-orange-500 font-semibold">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-extrabold mt-8">Urdu Summer Camp</h1>
        <p className="text-orange-500 font-semibold mt-2">
          A Fun & Immersive Learning Experience
        </p>

    

        <p className="mt-6 text-lg leading-8 text-slate-700">
          A short term summer program designed to help children enjoy Urdu through storytelling, games, themed activities, speaking practice, and creative learning.
        </p>
        

        <a
          href="https://wa.me/923322451745"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-6 bg-orange-500 text-white px-8 py-3 rounded-full font-bold shadow-md"
        >
          Reserve Your Spot on WhatsApp
        </a>

        <div className="mt-10 space-y-4">
          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Who This Program Is For</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Beginners and intermediate learners</li>
              <li>Children who prefer activity based learning</li>
              <li>Students who want to build confidence in a relaxed setting</li>
              <li>Children who want an enjoyable Urdu experience during summer break</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">What Your Child Will Gain</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Everyday Urdu vocabulary</li>
              <li>Improved listening and speaking confidence</li>
              <li>More comfort using Urdu naturally</li>
              <li>Interest and curiosity in the language</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">How the Camp Is Structured</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Storytelling and discussion</li>
              <li>Themed vocabulary learning</li>
              <li>Interactive games and activities</li>
              <li>Creative tasks such as drawing, describing, and imagining</li>
              <li>Group interaction and participation</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Themes & Activities</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Animals and nature</li>
              <li>Daily life and routines</li>
              <li>Emotions and expressions</li>
              <li>Imagination and storytelling</li>
              <li>Games, visual prompts, and speaking exercises</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Class Structure</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>3 sessions per week for 4 weeks</li>
              <li>12 total live classes in the program</li>
              <li>Virtual small group format</li>
              <li>5 to 6 children per group</li>
              <li>Structured yet fun, activity based learning</li>
            </ul>

            <div className="text-center mt-8">
              <a
                href="https://wa.me/923322451745"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-black text-white px-8 py-3 rounded-full font-bold"
              >
                Book Summer Camp Now
              </a>
            </div>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Language Approach</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Urdu introduced in a fun and natural way</li>
              <li>English used where needed for support</li>
              <li>Children encouraged to speak without pressure</li>
              <li>Focus on confidence and comfort with the language</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Pricing</summary>
            <p className="mt-4 text-xl font-bold">$72 | £55 | $100 CAD</p>

            <div className="mt-6 bg-[#FDF3E7] rounded-2xl p-6">
              <p className="font-bold text-lg">What you get:</p>
              <ul className="mt-3 space-y-2 text-slate-700">
                <li>✔ 12 live interactive classes</li>
                <li>✔ Small group learning with 5 to 6 students</li>
                <li>✔ Speaking practice in every session</li>
                <li>✔ Fun and engaging themed lessons</li>
              </ul>
            </div>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Limited Availability</summary>
            <p className="mt-4 text-slate-700 leading-8">
              Summer Camp is offered for a limited time only, with small group sizes to ensure quality learning and interaction.
            </p>
          </details>
        </div>

      

        <div className="mt-10 text-center">
          <a
            href="https://wa.me/923322451745"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-orange-400 hover:bg-orange-500 text-white px-8 py-3 rounded-full font-bold"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}