import { CircleCheck } from "lucide-react";

export default function Section3() {
    return (
        <section className="flex flex-col items-center mt-28 md:mt-40">
            <img
                src="/images/foto2.png"
                alt="Foto Luiza Lima"
                width={400}
                height={400}
                className="w-full h-auto"
            />

            <h1 className="font-titulo text-xl sm:text-2xl md:text-2xl mt-10 md:mt-20 text-center">
                A Mentora Por Trás do Método
            </h1>

            <p className="max-w-5xl mt-6 text-base sm:text-lg md:text-xl text-center leading-relaxed px-8">
                Sou a Dra. Luiza Lima, Biomédica Esteta e Estrategista de Conteúdo, conhecida como a Dra. do Marketing.
                Depois de anos atuando com harmonização facial, percebi que dominar a técnica não basta, quem não aparece, perde pacientes.
                Transformei essa experiência em um método exclusivo que ajuda doutoras a lotarem a agenda e se tornarem referência no digital.
                Pronta para atrair pacientes que valorizam seu trabalho?
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-8 mt-8 md:mt-16 mb-10 md:mb-20">
                <div className="flex items-center flex-col md:flex-row ">
                    <div className="p-3 md:p-5 relative top-8 md:top-0 md:left-10 flex md:flex-col items-center justify-center border-3 border-marrom bg-white text-white rounded-full">
                        <CircleCheck className="text-marrom inline z-10 w-[30px] md:w-[40px] h-auto" strokeWidth={1} />
                    </div>

                    <div className="px-6 py-6 pt-10 md:pt-[var(1/2)] md:pl-16 md:px-10 md:py-8 bg-marrom text-white max-w-xs sm:max-w-md">
                        <p className="text-base sm:text-lg md:text-xl text-center md:text-left">
                            Mentorando doutoras em todo o Brasil a se posicionarem com autoridade
                        </p>
                    </div>
                </div>

                <div className="flex items-center flex-col md:flex-row ">
                    <div className="p-3 md:p-5 relative top-8 md:top-0 md:left-10 flex md:flex-col items-center justify-center border-3 border-marrom bg-white text-white rounded-full">
                        <CircleCheck className="text-marrom inline z-10 w-[30px] md:w-[40px] h-auto" strokeWidth={1} />
                    </div>

                    <div className="px-6 py-6 pt-10 md:pt-[var(1/2)] md:pl-16 md:px-10 md:py-8 bg-marrom text-white max-w-xs sm:max-w-md">
                        <p className="text-base sm:text-lg md:text-xl text-center md:text-left">
                            Especialista em transformar técnica em presença digital estratégica
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
