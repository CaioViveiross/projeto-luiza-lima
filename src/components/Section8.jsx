import { FolderPen, MessageCircleQuestionMark, RotateCcw, ScreenShare } from "lucide-react";

export default function Section8() {
    return (
        <section className="flex flex-col-reverse md:flex-row justify-center items-center w-full gap-16 mt-40 md:mt-52 pb-40 px-6">
            <div className="flex flex-col items-center text-center md:text-left mt-10 max-w-3xl">
                <h1 className="font-titulo text-center text-2xl sm:text-3xl md:text-4xl leading-snug">
                    Chegou a Hora de Ser Referência no Digital
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 mt-16">
                    <div className="flex flex-col gap-2 items-center">
                        <div className="flex items-center gap-3">
                            <RotateCcw className="text-white" size={24} strokeWidth={1.5} />
                            <p className="text-lg sm:text-xl font-semibold">Acesso vitalício ao curso</p>
                        </div>
                        <p className="text-base sm:text-lg text-center">
                            Tenha acesso para sempre ao Feed&Flow e aprenda no seu ritmo.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2 items-center">
                        <div className="flex items-center gap-3">
                            <ScreenShare className="text-white" size={24} strokeWidth={1.5} />
                            <p className="text-lg sm:text-xl font-semibold">7 dias de garantia</p>
                        </div>
                        <p className="text-base sm:text-lg text-center">
                            Teste o curso por 7 dias. Se não for pra você, devolvemos 100% do valor.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2 items-center">
                        <div className="flex items-center gap-3">
                            <FolderPen className="text-white" size={24} strokeWidth={1.5} />
                            <p className="text-lg sm:text-xl font-semibold">Ferramentas exclusivas</p>
                        </div>
                        <p className="text-base sm:text-lg text-center">
                            Modelos de roteiros estratégicos, templates de Notion, Inteligência Artificial.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2 items-center">
                        <div className="flex items-center gap-3">
                            <MessageCircleQuestionMark className="text-white" size={24} strokeWidth={1.5} />
                            <p className="text-lg sm:text-xl font-semibold">Suporte para dúvidas</p>
                        </div>
                        <p className="text-base sm:text-lg text-center">
                            Conte com ajuda sempre que precisar. Estamos com você do início ao fim.
                        </p>
                    </div>
                </div>

                <p className="text-lg sm:text-xl mt-16 max-w-xl text-center">
                    Sua técnica já é impecável. Agora é hora de fazer o mundo enxergar isso.
                </p>

                <button
                    className="bg-gradiente-dourado text-black font-bold py-4 text-lg sm:text-xl px-10 rounded-full mt-16 hover:scale-105 transition-transform cursor-pointer"
                    onClick={() => (window.location.href = "https://chk.eduzz.com/KW8KQJED01")}
                >
                    Quero ser referência no digital
                </button>
            </div>

            <img
                src="/images/foto3.png"
                alt="Foto Luiza Lima"
                width={480}
                height={480}
                className="object-cover"
            />
        </section>
    );
}
