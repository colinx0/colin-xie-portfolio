import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <h1 className="text-5xl font-bold">Colin Xie</h1>
      <p className="mt-4 text-lg text-gray-600">SWE Projects 🚀</p>

      <div className="mt-10 space-y-4">
        <div className="p-4 rounded-xl shadow bg-white w-80">
          <h2 className="text-xl font-semibold">📊 Project 1</h2>
          <p className="text-gray-500">This will definitely be MindMapper</p>
        </div>

        <div className="p-4 rounded-xl shadow bg-white w-80">
          <h2 className="text-xl font-semibold">🤖 Project 2</h2>
          <p className="text-gray-500">Placeholder for some AI project I did earlier in the summer</p>
        </div>
      </div>
    </main>
  );
}