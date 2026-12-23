import {BookOpen} from 'lucide-react';
import {QuizEngine} from './components/QuizEngine';

export default function App() {
  return (
    <div className="flex min-h-[100dvh] flex-col justify-between bg-[#070709] text-[#F5F2EB]">
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-start px-3.5 py-5 sm:justify-center sm:px-6 sm:py-10">
        <header className="mb-5 text-center sm:mb-8">
          <p className="inline-flex items-center justify-center gap-2 font-display text-lg font-bold uppercase tracking-wider text-[#E5AF60] sm:gap-2.5 sm:text-2xl">
            <BookOpen className="h-4 w-4 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
            <span>Livro da Capa Preta</span>
          </p>
          <h1 className="mt-2 font-display text-[1.75rem] font-bold leading-[1.15] text-[#F5F2EB] sm:mt-2.5 sm:text-4xl lg:text-5xl [text-wrap:balance]">
            O Livro de São Cipriano completo na sua mão.
          </h1>
        </header>

        <QuizEngine />
      </main>

      <footer className="border-t border-white/10 px-4 py-4 text-center text-xs text-[#A19E99] sm:py-5">
        Livro da Capa Preta de São Cipriano · Acesso privado e sigiloso
      </footer>
    </div>
  );
}

