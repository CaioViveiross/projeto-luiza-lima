import { CircleCheck } from "lucide-react";

export default function Section6() {
    return (
        <section className="flex flex-col items-center justify-center mt-40 md:mt-52 px-6">
            <h1 className="font-titulo text-xl sm:text-2xl md:text-2xl text-center">
                Benefícios Reais para VOCÊ
            </h1>

            <p className="text-base sm:text-lg md:text-xl mt-6 text-center">
                Ao final do Feed&Flow, você terá:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-x-24 md:gap-y-12 mt-16 max-w-5xl">
                <div className="flex flex-col items-center justify-center gap-4 bg-marrom rounded-t-[50px] px-8 py-6 text-center">
                    <CircleCheck className="text-white" size={40} strokeWidth={1} />
                    <p className="text-base sm:text-lg md:text-xl text-white">
                        Um feed que comunica sua autoridade e diferenciais
                    </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-4 bg-marrom rounded-t-[50px] px-8 py-6 text-center">
                    <CircleCheck className="text-white" size={40} strokeWidth={1} />
                    <p className="text-base sm:text-lg md:text-xl text-white">
                        Um calendário de conteúdo estratégico, sem postagens soltas
                    </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-4 bg-marrom rounded-t-[50px] px-8 py-6 text-center">
                    <CircleCheck className="text-white" size={40} strokeWidth={1} />
                    <p className="text-base sm:text-lg md:text-xl text-white">
                        Pacientes ideais te procurando todos os dias
                    </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-4 bg-marrom rounded-t-[50px] px-8 py-6 text-center">
                    <CircleCheck className="text-white" size={40} strokeWidth={1} />
                    <p className="text-base sm:text-lg md:text-xl text-white">
                        Mais confiança para se posicionar como referência no digital
                    </p>
                </div>
            </div>
        </section>
    );
}
