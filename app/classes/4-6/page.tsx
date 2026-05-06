import Link from "next/link";

export default function LittleLearners() {
  return (
    <div className="min-h-screen bg-[#F5E8D8] px-6 py-10 text-black">
      <div className="max-w-4xl mx-auto">
        <Link href="/classes" className="text-orange-500 font-semibold">
          ← Back to Classes
        </Link>

        <h1 className="text-4xl font-extrabold mt-8">Little Learners</h1>
        <p className="text-orange-500 font-semibold mt-2">Ages 4 to 6</p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          A playful introduction to Urdu through sounds, poems, movement, storytelling, visuals, and early vocabulary building.
        </p>

        <a
          href="https://wa.me/923322451745"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-6 bg-orange-400 hover:bg-orange-500 text-white px-8 py-3 rounded-full font-bold"
        >
          Enquire on WhatsApp
        </a>

        <div className="mt-10 space-y-4">
          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Who This Class Is For</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Complete beginners</li>
              <li>Children who understand a few Urdu words but cannot speak yet</li>
              <li>Kids who learn best through play, repetition, and interaction</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">What Your Child Will Learn</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Basic Urdu vocabulary</li>
              <li>Listening and recognition skills</li>
              <li>Confidence in repeating and speaking simple words</li>
              <li>Gradual connection of words into simple phrases</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">How Classes Are Taught</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Sounds and poems</li>
              <li>Movement based activities</li>
              <li>Storytelling</li>
              <li>Visual learning</li>
              <li>Playful interaction with other children</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Class Structure</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>8 classes per month</li>
              <li>2 classes per week</li>
              <li>Virtual small group sessions</li>
              <li>3 to 5 children per class</li>
              <li>30 minutes for 2 children</li>
              <li>45 minutes for 3 to 5 children</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Program Structure</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Each level is 3 months long</li>
              <li>24 lessons per level</li>
              <li>Month 1 includes 8 new topic lessons</li>
              <li>Month 2 builds on those topics</li>
              <li>Month 3 is a review and reinforcement month</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Assessments & Progress Reports</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>In class assessments help tutors track progress</li>
              <li>Progress reports are shared every 3 months</li>
              <li>Tutors may recommend repeating a level where needed</li>
              <li>The goal is strong foundations, not rushed progress</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Learning Resources</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Worksheets emailed at the start of each new level</li>
              <li>Digital and printable resources included</li>
              <li>Session recordings available upon request</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Learning Pathway</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Foundation Stage</li>
              <li>Early Builder</li>
              <li>Sentence Builder</li>
              <li>Understanding Stage</li>
              <li>Fluent Speaker</li>
              <li>Advanced Communicator</li>
              <li>Literacy & Expression Stage</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Pricing</summary>
            <p className="mt-4 text-xl font-bold">$64 | £48 | $88 CAD per month</p>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>10% sibling discount available</li>
              <li>Free trial for the first class</li>
            </ul>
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