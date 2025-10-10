import { RotateCcw, ScreenShare, FolderPen } from "lucide-react";

export default function Header() {
  return (
    <header className="flex justify-center items-center flex-col pt-8 px-4 text-center">
      <img
        src="/images/logo.svg"
        alt="Logo Feed & Flow"
        className="w-64 sm:w-80 md:w-[300px] lg:w-[400px] h-auto"
      />

      <h1 className="font-titulo text-xl sm:text-2xl md:text-2xl mt-6">
        Do feed travado ao conteúdo com flow:
      </h1>

      <p className="max-w-96 sm:max-w-5xl text-base sm:text-lg md:text-xl text-center pt-8 sm:pt-10 px-8 sm:px-0">
        Transforme seu Instagram em uma vitrine estratégica que atrai pacientes
        ideais todos os dias, mesmo que você nunca tenha se sentido “boa” em
        criar conteúdo
      </p>

      <div className="flex flex-col md:flex-row flex-wrap justify-center gap-8 sm:gap-12 lg:gap-16 pt-12 sm:pt-16">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-2 sm:gap-3">
          <RotateCcw className="text-white inline-block flex-shrink-0 w-[26px] md:w-[20px] h-auto pt-1" />
          <p className="text-base sm:text-xl font-bold w-48 sm:w-56 text-center">
            Acesso vitalício ao curso
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-2 sm:gap-3">
          <ScreenShare className="text-white inline-block flex-shrink-0 w-[26px] md:w-[20px] h-auto pt-1" />
          <p className="text-base sm:text-xl font-bold w-40 sm:w-48 text-center">
            7 dias de garantia
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-2 sm:gap-3">
          <FolderPen className="text-white inline-block flex-shrink-0 w-[26px] md:w-[20px] h-auto pt-1" />
          <p className="text-base sm:text-xl font-bold w-48 sm:w-56 text-center">
            Ferramentas exclusivas
          </p>
        </div>
      </div>

      <button
        className="bg-gradiente-dourado text-black font-bold py-4 sm:py-5 md:py-6 text-lg sm:text-xl px-8 sm:px-10 rounded-full mt-10 sm:mt-12 hover:scale-103 cursor-pointer transition-transform"
        onClick={() => (window.location.href = "https://chk.eduzz.com/KW8KQJED01")}
      >
        Quero garantir minha vaga
      </button>
    </header>
  );
}
