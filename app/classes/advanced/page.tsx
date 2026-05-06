import Link from "next/link";

export default function AdvancedProgram() {
  return (
    <div className="min-h-screen bg-[#F5E8D8] px-6 py-10 text-black">
      <div className="max-w-4xl mx-auto">
        <Link href="/classes" className="text-orange-500 font-semibold">
          ← Back to Classes
        </Link>

        <h1 className="text-4xl font-extrabold mt-8">Advanced Urdu Program</h1>
        <p className="text-orange-500 font-semibold mt-2">Teens & Adults</p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          A focused and structured program for teens and adults who want to expand their Urdu comprehension, reading, and writing.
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
            <summary className="font-bold text-xl cursor-pointer">Who This Program Is For</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Teens and adults who want to build full Urdu language ability</li>
              <li>Learners who are comfortable with basic Urdu</li>
              <li>Students ready to improve reading and writing skills</li>
              <li>Serious learners looking for structured progress</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">What You Will Learn</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Strong reading skills in Urdu</li>
              <li>Structured writing ability</li>
              <li>Deeper comprehension of written and spoken Urdu</li>
              <li>Clear and well structured sentence formation</li>
              <li>Confidence in expressing ideas in Urdu</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">How Classes Are Taught</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Reading exercises and comprehension work</li>
              <li>Guided writing practice</li>
              <li>Structured sentence building</li>
              <li>Discussion and expression activities</li>
              <li>Correction and feedback for improvement</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Class Structure</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>8 classes per month</li>
              <li>2 classes per week</li>
              <li>Virtual small group sessions</li>
              <li>5 to 6 students per class</li>
              <li>1 hour per session</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Learning Focus Areas</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Reading comprehension</li>
              <li>Structured writing</li>
              <li>Sentence accuracy</li>
              <li>Vocabulary expansion</li>
              <li>Real life communication</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Program Structure</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Each level follows a 3 month cycle</li>
              <li>24 lessons per level</li>
              <li>Month 1 focuses on new concepts and reading foundations</li>
              <li>Month 2 focuses on writing and sentence development</li>
              <li>Month 3 focuses on review, refinement, and application</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Assessments & Progress Reports</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>In class assessments help monitor progress</li>
              <li>Detailed progress reports shared every 3 months</li>
              <li>Reports include reading ability, writing development, and comprehension level</li>
              <li>Progression is based on readiness and consistent improvement</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Learning Resources</summary>
            <ul className="list-disc ml-6 mt-4 space-y-2 text-slate-700">
              <li>Structured worksheets for each level</li>
              <li>Reading and writing materials provided</li>
              <li>Practice resources for continued learning at home</li>
            </ul>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Instructors</summary>
            <p className="mt-4 text-slate-700 leading-8">
              Advanced classes are led by highly experienced instructors with a strong focus on structured language development, detailed guidance, constructive feedback, and consistent student progress.
            </p>
          </details>

          <details className="bg-white rounded-2xl p-6 shadow-sm">
            <summary className="font-bold text-xl cursor-pointer">Pricing</summary>
            <p className="mt-4 text-xl font-bold">$120 | £90 | $160 CAD per month</p>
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