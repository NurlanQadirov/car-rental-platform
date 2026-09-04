"use client";

import { useActionState } from "react";
import { KeyRound, Lock, User } from "lucide-react";
import { login } from "@/app/admin/_actions/auth";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, {});

  return (
    <main className="min-h-screen w-full bg-[#050505] flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-[#121212] border border-white/10 rounded-2xl p-8 shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mb-4">
            <KeyRound className="text-[#D4AF37]" size={26} />
          </div>
          <h1 className="text-xl font-bold text-white">RentCar Admin</h1>
          <p className="text-gray-500 text-sm mt-1">Davam etmək üçün daxil olun</p>
        </div>

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">
              İstifadəçi adı
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                name="username"
                type="text"
                required
                autoFocus
                className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 pl-9 pr-3 text-sm text-white outline-none focus:border-[#D4AF37]/60 transition-colors"
                placeholder="admin"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">Şifrə</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                name="password"
                type="password"
                required
                className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 pl-9 pr-3 text-sm text-white outline-none focus:border-[#D4AF37]/60 transition-colors"
                placeholder="••••••••"
              />
            </div>
          </div>

          {state?.error && (
            <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full mt-2 py-2.5 rounded-lg bg-[#D4AF37] text-black font-bold text-sm uppercase tracking-wider hover:bg-[#D4AF37]/90 transition-colors disabled:opacity-50"
          >
            {pending ? "Yoxlanılır..." : "Daxil ol"}
          </button>
        </form>
      </div>
    </main>
  );
}
