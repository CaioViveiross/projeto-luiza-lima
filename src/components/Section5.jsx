import { Bot, Calendar, Camera, Star, TvMinimalPlay } from "lucide-react";

export default function Section5() {
    return (
        <div className="flex justify-center items-center flex-col pt-28">
            <p className="text-2xl max-w-5xl text-center mx-auto">
                Ao se matricular, você recebe um pacote de ferramentas e experiências de presente que aceleram seus resultados:
            </p>

            <div className="flex flex-col mt-20 w-full gap-24 relative ">
                {/* Item 1 - Esquerda */}
                <div className="flex items-center gap-8">
                    <div className="w-48 h-[3px] bg-marrom"></div>
                    <Calendar className="text-dourado" size={40} strokeWidth={1}/>
                    <p className="text-xl whitespace-nowrap font-semibold">Template do Cronograma de Posts</p>
                    <p className="text-xl italic font-extralight whitespace-nowrap">
                        planeje 30 dias em minutos
                    </p>
                </div>

                {/* Item 2 - Direita */}
                <div className="flex items-center gap-8 justify-end">
                    <p className="text-xl italic font-extralight text-right">
                        inteligência artificial pronta para escrever roteiros<br />
                        para Reels e stories que convertem
                    </p>
                    <p className="text-xl whitespace-nowrap font-semibold">IA Script&Flow</p>
                    <Bot className="text-dourado" size={40} strokeWidth={1}/>
                    <div className="w-48 h-[3px] bg-marrom "></div>
                </div>

                {/* Item 3 - Esquerda */}
                <div className="flex items-center gap-8">
                    <div className="w-48 h-[3px] bg-marrom"></div>
                    <Camera className="text-dourado" size={40} strokeWidth={1}/>
                    <p className="text-xl whitespace-nowrap font-semibold">Lista de Equipamentos</p>
                    <p className="text-xl italic font-extralight whitespace-nowrap ">
                        indicação de iluminação e áudio profissionais
                    </p>
                </div>

                {/* Item 4 - Direita */}
                <div className="flex items-center gap-8 justify-end">
                    <p className="text-xl italic font-extralight whitespace-nowrap">exclusiva para a Lista VIP</p>
                    <p className="text-xl whitespace-nowrap font-semibold">Aula Ao Vivo de Posicionamento</p>
                    <TvMinimalPlay className="text-dourado" size={40} strokeWidth={1} />
                    <div className="w-48 h-[3px] bg-marrom "></div>
                </div>

                {/* Item 5 - Esquerda */}
                <div className="flex items-center gap-8">
                    <div className="w-48 h-[3px] bg-marrom"></div>
                    <Star className="text-dourado" size={40} strokeWidth={1}/>
                    <p className="text-xl whitespace-nowrap font-semibold">Consultoria Premium Individual</p>
                    <p className="text-xl italic font-extralight whitespace-nowrap">
                        para as 3 primeiras matrículas
                    </p>
                </div>
            </div>
        </div>
    )
}