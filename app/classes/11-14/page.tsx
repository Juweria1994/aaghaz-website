import Link from "next/link";

export default function ConfidentCommunicators() {
  return (
    <div className="min-h-screen bg-[#F5E8D8] px-6 py-10 text-black">
      <div className="max-w-4xl mx-auto">
        <Link href="/classes" className="text-orange-500 font-semibold">
          ← Back to Classes
        </Link>

        <h1 className="text-4xl font-extrabold mt-8">Confident Communicators</h1>
        <p className="text-orange-500 font-semibold mt-2">Ages 11 to 14</p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          Structured learning to help students speak clearly, understand better, and communicate with confidence.
        </p>

        <a href="https://wa.me/923322451745" target="_blank" rel="noopener noreferrer" className="inline-block mt-6 bg-orange-400 hover:bg-orange-500 text-white px-8 py-3 rounded-full font-bold">
          Enquire on WhatsApp
        </a>

        <div className="mt-10 space-y-4">
          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Who This Class Is For</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Students who understand Urdu but lack fluency</li>
              <li>Children who want to speak more naturally and confidently</li>
              <li>Learners ready for structured language development</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">What Your Child Will Learn</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Speaking in full and meaningful Urdu sentences</li>
              <li>Everyday conversation skills</li>
              <li>Clear expression of thoughts, ideas, and opinions</li>
              <li>Better understanding of spoken Urdu</li>
              <li>Gradual reading and writing practice</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">How Classes Are Taught</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Guided conversation practice</li>
              <li>Topic based discussions</li>
              <li>Reading and comprehension activities</li>
              <li>Writing exercises introduced gradually</li>
              <li>Real life scenario practice</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Class Structure</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>8 classes per month</li>
              <li>2 classes per week</li>
              <li>Virtual small group sessions</li>
              <li>3 to 5 students per class</li>
              <li>30 minutes for 2 students</li>
              <li>45 minutes for 3 to 5 students</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Program Structure</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Each level is 3 months long</li>
              <li>24 lessons per level</li>
              <li>Month 1 introduces new concepts and vocabulary</li>
              <li>Month 2 focuses on application through speaking and writing</li>
              <li>Month 3 is for review and reinforcement</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Assessments & Progress Reports</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Regular in class assessments</li>
              <li>Progress reports are shared every 3 months</li>
              <li>Reports include speaking confidence and comprehension ability</li>
              <li>Tutors may recommend progression or level repetition where needed</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Learning Resources</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Worksheets and structured material provided</li>
              <li>Reading and writing support resources included</li>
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
          <a href="https://wa.me/923322451745" target="_blank" rel="noopener noreferrer" className="inline-block bg-orange-400 hover:bg-orange-500 text-white px-8 py-3 rounded-full font-bold">
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}