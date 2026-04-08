
'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black overflow-hidden font-sans selection:bg-red-500/30">
      {/* Animated gradient orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-red-700/15 rounded-full blur-[150px] animate-pulse delay-1000" />
      <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] bg-red-500/10 rounded-full blur-[100px] animate-pulse delay-700" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Main content */}
      <main
        className={`relative z-10 flex flex-col items-center justify-center w-full max-w-4xl px-8 py-16 transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Logo container with glassmorphism */}
        <div className="relative mb-12 group">
          <div className="absolute inset-0 bg-red-600/20 blur-3xl rounded-full group-hover:bg-red-600/30 transition-all duration-500" />
          <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-red-600/10 group-hover:shadow-red-600/20 transition-all duration-500">
            <img
              src="/noton.png"
              alt="Logomarca Noton"
              className="w-80 h-auto mx-auto"
            />
          </div>
        </div>

        {/* Heading with gradient text */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-center mb-6 leading-tight">
          <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Comércio de Móveis
          </span>
          <br />
          <span className="bg-gradient-to-r from-red-500 via-red-400 to-red-600 bg-clip-text text-transparent">
            e Decoração
          </span>
        </h1>

        {/* Divider */}
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mb-8 rounded-full" />

        {/* Description with glassmorphism card */}
        <div className="relative max-w-2xl">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-xl">
            <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed text-center">
              Aguarde, estamos preparando algo{' '}
              <span className="text-red-400 font-semibold">incrível</span>{' '}
              para você! Em breve, lançaremos nosso site de comércio de móveis
              e decoração. Fique atento para{' '}
              <span className="text-red-400 font-semibold">novidades</span> e{' '}
              <span className="text-red-400 font-semibold">
                ofertas exclusivas
              </span>
              .
            </p>
          </div>
        </div>



     
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full px-8 py-6 text-center text-zinc-600 text-sm border-t border-white/5">
        © 2026 Noton — Todos os direitos reservados
      </footer>
    </div>
  );
}
