import dynamic from "next/dynamic";

const Bridge = dynamic(() => import("@/components/Bridge").then((mod) => mod.Bridge), {
  ssr: false,
  loading: () => (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700 shadow-xl">
          <div className="flex justify-center items-center py-12">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </div>
    </main>
  ),
});

export default function Home() {
  return <Bridge />;
}
