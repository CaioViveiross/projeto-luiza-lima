import { FolderPen, RotateCcw, ScreenShare } from "lucide-react";

export default function Section4() {
    return (
        <section className="flex flex-col items-center mt-28 md:mt-40">
            <h1 className="font-titulo text-xl sm:text-2xl md:text-2xl text-center">
                O Que Você Vai Aprender
            </h1>

            <p className="text-base sm:text-lg md:text-xl mt-6 text-center max-w-3xl px-4">
                No Feed&Flow, você terá um passo a passo prático e direto ao ponto:
            </p>

            <div className="flex flex-col w-full gap-20 mt-20 md:gap-30 ">
                {/* === BLOCO 1 === */}
                <div className="flex flex-col sm:flex-row justify-between w-full items-center gap-20 ">
                    {/* Esquerda */}
                    <div className="flex gap-6 items-start ">
                        <div className="flex flex-col gap-4">
                            <div className="flex gap-3 items-center">
                                <div className="flex gap-4 md:gap-8 items-center">
                                    <div className="w-10 h-1 md:h-2 md:w-28 bg-marrom"></div>
                                    <p className="text-dourado text-3xl md:text-4xl font-bold">01</p>
                                </div>
                                <p className="text-base sm:text-lg md:text-xl font-bold mr-14 md:mr-36">
                                    Posicionamento Estético no Digital
                                </p>
                            </div>
                            <p className="text-base sm:text-lg md:text-xl ml-14 md:ml-36">
                                Como ser referência antes mesmo da paciente te conhecer.
                            </p>
                        </div>
                    </div>

                    {/* Direita */}
                    <div className="flex gap-6 items-start">
                        <div className="flex flex-col gap-4 text-end">
                            <div className="flex gap-3 justify-end items-center">
                                <p className="text-base sm:text-lg md:text-xl font-bold ml-14 md:ml-36">
                                    Conteúdo com Propósito
                                </p>
                                <div className="flex gap-4 md:gap-8 items-center">
                                    <p className="text-dourado text-3xl md:text-4xl font-bold">02</p>
                                    <div className="w-10 h-1 md:h-2 md:w-28 bg-marrom"></div>
                                </div>
                                
                            </div>
                            <p className="text-base sm:text-lg md:text-xl text-end mr-14 md:mr-36">
                                Transforme postagens aleatórias em estratégia de autoridade.
                            </p>
                        </div>
                        
                    </div>
                </div>

                {/* === BLOCO 2 === */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-20">
                    {/* Esquerda */}
                    <div className="flex gap-6 items-start ">
                        <div className="flex flex-col gap-4">
                            <div className="flex gap-3 items-center">
                                <div className="flex gap-4 md:gap-8 items-center">
                                    <div className="w-10 h-1 md:h-2 md:w-28 bg-marrom"></div>
                                    <p className="text-dourado text-3xl md:text-4xl font-bold">03</p>
                                </div>
                                <p className="text-base sm:text-lg md:text-xl font-bold mr-14 md:mr-36">
                                    Antes e Depois com Excelência
                                </p>
                            </div>
                            <p className="text-base sm:text-lg md:text-xl ml-14 md:ml-36">
                                Crie provas visuais irresistíveis que valorizam seu trabalho.
                            </p>
                        </div>
                    </div>

                    {/* Direita */}
                    <div className="flex gap-6 items-start">
                        <div className="flex flex-col gap-4 text-end">
                            <div className="flex gap-3 justify-end items-center">
                                <p className="text-base sm:text-lg md:text-xl font-bold ml-14 md:ml-36">
                                    Roteiros Estratégicos (Script&Flow)
                                </p>
                                <div className="flex gap-4 md:gap-8 items-center">
                                    <p className="text-dourado text-3xl md:text-4xl font-bold">04</p>
                                    <div className="w-10 h-1 md:h-2 md:w-28 bg-marrom"></div>
                                </div>
                                
                            </div>
                            <p className="text-base sm:text-lg md:text-xl text-end mr-14 md:mr-36">
                                Nunca mais trave na hora de gravar.
                            </p>
                        </div>
                        
                    </div>
                </div>

                {/* === BLOCO 3 === */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-20 ">
                    {/* Esquerda */}
                    <div className="flex gap-6 items-start ">

                        <div className="flex flex-col gap-4">
                            <div className="flex gap-3 items-center">
                                <div className="flex gap-4 md:gap-8 items-center">
                                    <div className="w-10 h-1 md:h-2 md:w-28 bg-marrom"></div>
                                    <p className="text-dourado text-3xl md:text-4xl font-bold">05</p>
                                </div>
                                <p className="text-base sm:text-lg md:text-xl font-bold mr-14 md:mr-36">
                                    Iluminação e Cenários
                                </p>
                            </div>
                            <p className="text-base sm:text-lg md:text-xl ml-14 md:ml-36">
                                Imagem que comunica sofisticação e autoridade.
                            </p>
                        </div>
                    </div>

                    {/* Direita */}
                    <div className="flex gap-6 items-start">
                        <div className="flex flex-col gap-4 text-end">
                            <div className="flex gap-3 justify-end items-center">
                                <p className="text-base sm:text-lg md:text-xl font-bold ml-14 md:ml-36">
                                    Gravação Profissional com Celular
                                </p>
                                <div className="flex gap-4 md:gap-8 items-center">
                                    <p className="text-dourado text-3xl md:text-4xl font-bold">06</p>
                                    <div className="w-10 h-1 md:h-2 md:w-28 bg-marrom"></div>
                                </div>
                                
                            </div>
                            <p className="text-base sm:text-lg md:text-xl text-end mr-14 md:mr-36">
                                Vídeos com cara profissional, mesmo sem estúdio.
                            </p>
                        </div>
                        
                    </div>
                </div>

                {/* === BLOCO 4 === */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-20 ">
                    {/* Esquerda */}
                    <div className="flex gap-6 items-start ">

                        <div className="flex flex-col gap-4">
                            <div className="flex gap-3 items-center">
                                <div className="flex gap-4 md:gap-8 items-center">
                                    <div className="w-10 h-1 md:h-2 md:w-28 bg-marrom"></div>
                                    <p className="text-dourado text-3xl md:text-4xl font-bold">07</p>
                                </div>
                                <p className="text-base sm:text-lg md:text-xl font-bold  mr-14 md:mr-36">
                                    Edição Rápida e Estratégica
                                </p>
                            </div>
                            <p className="text-base sm:text-lg md:text-xl ml-14 md:ml-36">
                                Transforme seus vídeos em <br/>conteúdos prontos para encantar.
                            </p>
                        </div>
                    </div>

                    {/* Direita */}
                    <div className="flex gap-6 items-end">
                        <div className="flex flex-col gap-4 text-end">
                            <div className="flex gap-3 justify-end items-center">
                                <p className="text-base sm:text-lg md:text-xl font-bold  ml-14 md:ml-36">
                                    Publicação com Estratégia
                                </p>
                                <div className="flex gap-4 md:gap-8 items-center">
                                    <p className="text-dourado text-3xl md:text-4xl font-bold">08</p>
                                    <div className="w-10 h-1 md:h-2 md:w-28 bg-marrom"></div>
                                </div>
                                
                            </div>
                            <p className="text-base sm:text-lg md:text-xl text-end mr-14 md:mr-36">
                                Melhores horários, legendas e formatos que convertem.
                            </p>
                        </div>
                        
                    </div>
                </div>

                {/* === BÔNUS === */}
                <div className="flex flex-col items-center text-center mt-6 md:mt-20">
                    <div className="flex items-center justify-between w-full gap-4">
                        <div className="w-10 h-1 sm:w-80 md:h-2 bg-marrom"></div>
                        <p className="text-xl sm:text-2xl md:text-3xl text-dourado font-bold">
                            Bônus – Métricas que Importam
                        </p>
                        <div className="w-10 h-1 sm:w-80 md:h-2 bg-marrom"></div>
                    </div>

                    <p className="text-base sm:text-lg md:text-xl max-w-2xl mt-10 px-8">
                        Aprenda a interpretar dados de forma simples e usar os números ao seu favor
                        para atrair mais pacientes.
                    </p>

                    <button className="bg-gradiente-dourado text-black font-bold py-3 px-8 text-base sm:text-lg md:text-xl rounded-full mt-8 hover:scale-105 transition-transform" onClick={() => (window.location.href = "https://chk.eduzz.com/KW8KQJED01")}>
                        Quero me posicionar no digital
                    </button>

                    <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-12">
                        <div className="flex gap-2 items-center">
                            <RotateCcw className="text-white inline-block flex-shrink-0" size={26} />
                            <p className="text-base sm:text-lg font-bold text-center">
                                Acesso vitalício ao curso
                            </p>
                        </div>
                        <div className="flex gap-2 items-center">
                            <ScreenShare className="text-white inline-block flex-shrink-0" size={26} />
                            <p className="text-base sm:text-lg font-bold text-center">
                                7 dias de garantia
                            </p>
                        </div>
                        <div className="flex gap-2 items-center">
                            <FolderPen className="text-white inline-block flex-shrink-0" size={26} />
                            <p className="text-base sm:text-lg font-bold text-center">
                                Ferramentas exclusivas
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
