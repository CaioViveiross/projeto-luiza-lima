import { Bot, Calendar, Camera, Star, TvMinimalPlay } from "lucide-react";

export default function Section5() {
    return (
        <section className="flex flex-col items-center mt-16 md:mt-40">
            <p className="text-base sm:text-lg md:text-xl max-w-5xl text-center mx-auto px-8">
                Ao se matricular, você recebe um pacote de ferramentas e experiências de presente que aceleram seus resultados:
            </p>

            <div className="flex flex-col items-center mt-16 md:mt-28 w-full gap-16 md:gap-24 px-8 md:px-0">
                {/* === ITEM 1 === */}
                <div className="flex flex-col md:self-start md:flex-row items-center justify-start md:justify-start gap-6 md:gap-8 text-center md:text-left">
                    <div className="hidden md:block w-32 md:w-48 h-[3px] bg-marrom"></div>
                    <Calendar className="text-dourado flex-shrink-0" size={40} strokeWidth={1}/>
                    <div className="flex gap-4 flex-col md:flex-row">
                        <p className="text-base sm:text-lg md:text-xl font-semibold">Template do Cronograma de Posts</p>
                        <p className="text-base sm:text-lg md:text-xl italic font-extralight">
                            planeje 30 dias em minutos
                        </p>
                    </div>
                </div>

                {/* === ITEM 2 === */}
                <div className="flex flex-col md:self-end md:flex-row-reverse items-center justify-end gap-6 md:gap-8 text-center md:text-right">
                    <div className="hidden md:block w-32 md:w-48 h-[3px] bg-marrom"></div>
                    <Bot className="text-dourado flex-shrink-0" size={40} strokeWidth={1}/>
                    <div className="flex gap-4 flex-col md:flex-row-reverse items-center">
                        <p className="text-base sm:text-lg md:text-xl font-semibold">IA Script&Flow</p>
                        <p className="text-base sm:text-lg md:text-xl italic font-extralight">
                            inteligência artificial pronta para escrever roteiros<br className="hidden md:block" />
                            para Reels e stories que convertem
                        </p>
                    </div>
                </div>

                {/* === ITEM 3 === */}
                <div className="flex flex-col md:self-start md:flex-row items-center justify-start md:justify-start gap-6 md:gap-8 text-center md:text-left">
                    <div className="hidden md:block w-32 md:w-48 h-[3px] bg-marrom"></div>
                    <Camera className="text-dourado flex-shrink-0" size={40} strokeWidth={1}/>
                    <div className="flex gap-4 flex-col md:flex-row">
                        <p className="text-base sm:text-lg md:text-xl font-semibold">Lista de Equipamentos</p>
                        <p className="text-base sm:text-lg md:text-xl italic font-extralight">
                            indicação de iluminação e áudio profissionais
                        </p>
                    </div>
                </div>

                {/* === ITEM 4 === */}
                <div className="flex flex-col md:self-end md:flex-row-reverse items-center justify-end gap-6 md:gap-8 text-center md:text-right">
                    <div className="hidden md:block w-32 md:w-48 h-[3px] bg-marrom"></div>
                    <TvMinimalPlay className="text-dourado flex-shrink-0" size={40} strokeWidth={1}/>
                    <div className="flex gap-4 flex-col md:flex-row-reverse">
                        <p className="text-base sm:text-lg md:text-xl font-semibold">Aula Ao Vivo de Posicionamento</p>    
                        <p className="text-base sm:text-lg md:text-xl italic font-extralight">
                            exclusiva para a Lista VIP
                        </p>
                    </div>
                </div>

                {/* === ITEM 5 === */}
                <div className="flex flex-col md:self-start md:flex-row items-center justify-start md:justify-start gap-6 md:gap-8 text-center md:text-left">
                    <div className="hidden md:block w-32 md:w-48 h-[3px] bg-marrom"></div>
                    <Star className="text-dourado flex-shrink-0" size={40} strokeWidth={1}/>
                    <div className="flex gap-4 flex-col md:flex-row">
                        <p className="text-base sm:text-lg md:text-xl font-semibold">Consultoria Premium Individual</p>
                        <p className="text-base sm:text-lg md:text-xl italic font-extralight">
                            para as 3 primeiras matrículas
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
