import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6">
      <div className="bg-black/70 backdrop-blur-xl p-8 rounded-2xl border border-yellow-700/40 w-full max-w-md shadow-[0_0_20px_rgba(255,215,0,0.2)] animate-fadeIn">

        <h2 className="text-3xl font-bold text-center text-yellow-400 mb-6">
          Create Account
        </h2>

        <form className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm">Full Name</label>
            <input type="text"
              className="w-full mt-1 p-3 bg-black/60 text-white rounded-xl border border-yellow-700/40 outline-none"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input type="email"
              className="w-full mt-1 p-3 bg-black/60 text-white rounded-xl border border-yellow-700/40 outline-none"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <input type="password"
              className="w-full mt-1 p-3 bg-black/60 text-white rounded-xl border border-yellow-700/40 outline-none"
              placeholder="••••••••"
            />
          </div>

          <button className="w-full bg-yellow-500 hover:bg-yellow-400 text-black py-3 rounded-xl font-bold text-lg mt-2 transition">
            Sign Up
          </button>
        </form>

        <p className="text-gray-400 text-sm text-center mt-4">
          Already registered?{" "}
          <Link to="/login" className="text-yellow-400 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>

      <style>{`
        .animate-fadeIn {
          animation: fadeIn .6s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
