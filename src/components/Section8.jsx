import { FolderPen, MessageCircleQuestionMark, RotateCcw, ScreenShare } from "lucide-react";

export default function Section8() {
    return (
        <div className="flex pt-20 w-full justify-around pb-20">
            <div className="flex items-center text-center mt-10 flex-col ">
                <h1 className="font-titulo text-4xl max-w-3xl">Chegou a Hora de Ser Referência no Digital</h1>
                <div className="grid grid-cols-2 grid-rows-2 gap-x-16 gap-y-8 mt-16">
                    <div className="flex flex-col items-start justify-center gap-2 px-10 py-5 ">
                        <div className="flex flex-row gap-2">
                            <RotateCcw className="text-white inline" size={24} />
                            <p className="text-xl font-semibold">Acesso vitalício ao curso</p>
                        </div>
                        <p className="text-xl w-74 text-start">Tenha acesso para sempre ao Feed&Flow e aprenda no seu ritmo.</p>
                    </div>
                    <div className="flex flex-col items-start justify-center gap-2 px-10 py-5 ">
                        <div className="flex flex-row gap-2">
                            <ScreenShare className="text-white inline" size={24} />
                            <p className="text-xl font-semibold">Acesso vitalício ao curso</p>
                        </div>
                        <p className="text-xl w-74 text-start">Tenha acesso para sempre ao Feed&Flow e aprenda no seu ritmo.</p>
                    </div>
                    <div className="flex flex-col items-start justify-center gap-2 px-10 py-5 ">
                        <div className="flex flex-row gap-2">
                            <FolderPen className="text-white inline" size={24} />
                            <p className="text-xl font-semibold">Acesso vitalício ao curso</p>
                        </div>
                        <p className="text-xl w-74 text-start">Tenha acesso para sempre ao Feed&Flow e aprenda no seu ritmo.</p>
                    </div>
                    <div className="flex flex-col items-start justify-center gap-2 px-10 py-5 ">
                        <div className="flex flex-row gap-2">
                            <MessageCircleQuestionMark className="text-white inline" size={24} />
                            <p className="text-xl font-semibold">Acesso vitalício ao curso</p>
                        </div>
                        <p className="text-xl w-74 text-start">Tenha acesso para sempre ao Feed&Flow e aprenda no seu ritmo.</p>
                    </div>
                </div>
                <p className="text-xl max-w-xl mt-10">Sua técnica já é impecável. Agora é hora de fazer o mundo enxergar isso.</p>
                <button className="bg-gradiente-dourado max-w-xl mx-auto text-black font-bold py-4 text-xl px-10 rounded-full mt-8 hover:scale-103 cursor-pointer transition-transform ">Quero ser referência no digital</button>
            </div>
            <img src="/images/foto3.png" alt="Foto Luiza Lima" width={500} height={500} />
        </div>
    )
}