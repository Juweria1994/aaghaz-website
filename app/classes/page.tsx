import Link from "next/link";

export default function ClassesPage() {
  return (
    <div className="min-h-screen bg-[#F5E8D8] text-black px-6 py-10">
      <div className="max-w-5xl mx-auto">

        <Link href="/" className="text-orange-500 font-semibold">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold mt-6 text-center">Regular Classes</h1>
        <p className="text-center text-slate-700 mt-3">
          Choose the right age group for your child
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <Link href="/classes/4-6">
            <div className="bg-white p-6 rounded-3xl shadow text-center hover:shadow-md transition">
              <h3 className="text-xl font-bold">Little Learners</h3>
              <p className="text-sm mt-2">Ages 4 to 6</p>
            </div>
          </Link>

          <Link href="/classes/7-10">
            <div className="bg-white p-6 rounded-3xl shadow text-center hover:shadow-md transition">
              <h3 className="text-xl font-bold">Growing Speakers</h3>
              <p className="text-sm mt-2">Ages 7 to 10</p>
            </div>
          </Link>

          <Link href="/classes/11-14">
            <div className="bg-white p-6 rounded-3xl shadow text-center hover:shadow-md transition">
              <h3 className="text-xl font-bold">Confident Communicators</h3>
              <p className="text-sm mt-2">Ages 11 to 14</p>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}