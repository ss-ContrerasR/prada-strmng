// app/login/page.tsx o cualquier componente
"use client";

import { LoginLink } from "@kinde-oss/kinde-auth-nextjs/components";

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center h-screen bg-slate-800">
      <LoginLink className="px-6 py-3 text-white bg-purple-600 rounded-lg shadow-lg hover:bg-purple-500 transition-all">
        Iniciar sesión con Kinde
      </LoginLink>
    </div>
  );
}
