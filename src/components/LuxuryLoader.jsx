import { useEffect, useState } from "react";

export default function LuxuryLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 2000); // 2 seconds
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black">

      {/* Gold Circle */}
      <div className="w-28 h-28 border-4 border-yellow-600 rounded-full flex items-center justify-center animate-pulse shadow-[0_0_30px_rgba(255,215,0,0.6)]">
        <span className="text-3xl font-bold text-yellow-400 tracking-wide">
          ED
        </span>
      </div>

      <p className="mt-4 text-yellow-400 text-lg font-medium tracking-widest">
        EliteDrive
      </p>

      <div className="mt-2 w-32 h-1 bg-yellow-900 rounded-full overflow-hidden">
        <div className="h-full bg-yellow-400 animate-[loadbar_1.8s_ease-in-out_infinite]"></div>
      </div>

      <style>{`
        @keyframes loadbar {
          0% { width: 0%; }
          50% { width: 90%; }
          100% { width: 0%; }
        }
      `}</style>
    </div>
  );
}
