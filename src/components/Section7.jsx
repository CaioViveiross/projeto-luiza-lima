import { Ban, CircleCheck } from "lucide-react";

export default function Section7() {
    return (
        <section className="flex flex-col items-center justify-center mt-40 md:mt-52 px-6 sm:px-8 md:px-0">
            <h1 className="font-titulo text-xl sm:text-2xl md:text-2xl text-center">
                Para quem é este curso
            </h1>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-16 md:gap-20 pt-16 max-w-5xl w-full">
                <div className="flex flex-col items-center text-center md:text-left">
                    <p className="text-base sm:text-lg md:text-xl font-semibold">
                        É para você se
                    </p>
                    <ul className="pt-8 space-y-4 text-sm sm:text-base md:text-lg">
                        <li className="flex items-start gap-3 text-left">
                            <CircleCheck
                                className="text-[#339A43] flex-shrink-0 mt-1"
                                size={22}
                                strokeWidth={1}
                            />
                            Já domina a técnica, mas sente que sua agenda não reflete sua capacidade
                        </li>
                        <li className="flex items-start gap-3 text-left">
                            <CircleCheck
                                className="text-[#339A43] flex-shrink-0 mt-1"
                                size={22}
                                strokeWidth={1}
                            />
                            Quer transformar seu Instagram em uma vitrine de autoridade
                        </li>
                        <li className="flex items-start gap-3 text-left">
                            <CircleCheck
                                className="text-[#339A43] flex-shrink-0 mt-1"
                                size={22}
                                strokeWidth={1}
                            />
                            Busca pacientes que valorizam seu trabalho, sem disputar por preço
                        </li>
                    </ul>
                </div>

                {/* === DIVISOR === */}
                <div className="flex h-[2px] w-80 sm:h-80 sm:w-[2px] items-center justify-center">
                    <div className="h-[2px] w-[80%] sm:h-[60%] sm:w-[2px] sm:mt-16 bg-white"></div>
                </div>

                <div className="flex flex-col items-center text-center md:text-right">
                    <p className="text-base sm:text-lg md:text-xl font-semibold">
                        Não é para você se
                    </p>
                    <ul className="pt-8 space-y-4 text-sm sm:text-base md:text-lg">
                        <li className="flex items-start gap-3 text-left md:text-right md:justify-end">
                            <Ban
                                className="text-[#F61313] flex-shrink-0 mt-1"
                                size={22}
                                strokeWidth={1}
                            />
                            Já domina a técnica, mas sente que sua agenda não reflete sua capacidade
                        </li>
                        <li className="flex items-start gap-3 text-left md:text-right md:justify-end">
                            <Ban
                                className="text-[#F61313] flex-shrink-0 mt-1"
                                size={22}
                                strokeWidth={1}
                            />
                            Quer transformar seu Instagram em uma vitrine de autoridade
                        </li>
                        <li className="flex items-start gap-3 text-left md:text-right md:justify-end">
                            <Ban
                                className="text-[#F61313] flex-shrink-0 mt-1"
                                size={22}
                                strokeWidth={1}
                            />
                            Busca pacientes que valorizam seu trabalho, sem disputar por preço
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}
