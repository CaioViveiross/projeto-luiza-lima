import { RotateCcw, ScreenShare, FolderPen } from "lucide-react";

export default function Header() {
  return (
    <header className="flex justify-center items-center flex-col pt-8">
      <img src="/images/logo.svg" alt="Logo Feed & Flow" width={500} height={500} />
      <h1 className="font-titulo text-4xl">Do feed travado ao conteúdo com flow:</h1>
      <p className="w-5xl text-2xl text-center pt-12">Transforme seu Instagram em uma vitrine estratégica que atrai pacientes ideais todos os dias, mesmo que você nunca tenha se sentido “boa” em criar conteúdo</p>
      <div className="flex gap-16 pt-16">
        <div className="flex gap-2">
          <RotateCcw className="text-white" size={28} />
          <p className="text-xl font-bold w-56 text-center mb-4">Acesso vitalício ao curso</p>
        </div>
        <div className="flex gap-2">
          <ScreenShare className="text-white" size={28} />
          <p className="text-xl font-bold w-48 text-center mb-4">7 dias de garantia</p>
        </div>
        <div className="flex gap-2">
          <FolderPen className="text-white" size={28} />
          <p className="text-xl font-bold w-56 text-center mb-4">Ferramentas exclusivas</p>
        </div>
      </div>
      <button
        className="bg-gradiente-dourado text-black font-bold py-6 text-xl px-10 rounded-full mt-12 hover:scale-103 cursor-pointer transition-transform"
        onClick={() => window.location.href = 'https://chk.eduzz.com/4w6flkh6'}>
        Quero garantir minha vaga
      </button>
    </header>
  )
}