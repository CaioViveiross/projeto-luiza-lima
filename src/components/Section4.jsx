import { FolderPen, RotateCcw, ScreenShare } from "lucide-react";

export default function Section4() {
    return (
        <div className="flex items-center flex-col pt-28 ">
            <h1 className="font-titulo text-4xl">O Que Você Vai Aprender</h1>
            <p className="text-2xl mt-6">No Feed&Flow, você terá um passo a passo prático e direto ao ponto:</p>

            <div className="flex flex-col w-full gap-10 mt-16">
                {/* Primeira Linha */}
                <div className="flex mt-10 w-full justify-between">
                    <div className="flex gap-8 items-start">
                        <div className="w-32 h-2 bg-marrom"></div>
                        <div className="flex flex-col gap-6 relative bottom-4">
                            <div className="flex gap-4">
                                <p className="text-dourado text-4xl font-bold">01</p>
                                <p className="text-xl font-bold w-76">Posicionamento Estético no Digital</p>
                            </div>
                            <div>
                                <p className="text-2xl w-92">Como ser referência antes mesmo da paciente te conhecer.</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-8 items-start">
                        <div className="flex flex-col gap-6 relative bottom-4">
                            <div className="flex gap-4 justify-end">
                                <p className="text-xl font-bold w-64 text-end">Conteúdo com Propósito</p>
                                <p className="text-dourado text-4xl font-bold">02</p>
                            </div>
                            <div>
                                <p className="text-2xl w-92 text-end">Transforme postagens aleatórias em estratégia de autoridade.</p>
                            </div>
                        </div>
                        <div className="w-32 h-2 bg-marrom"></div>

                    </div>
                </div>

                {/* Segunda Linha */}
                <div className="flex mt-16 w-full justify-between">
                    <div className="flex gap-8 items-start">
                        <div className="w-32 h-2 bg-marrom"></div>
                        <div className="flex flex-col gap-6 relative bottom-4">
                            <div className="flex gap-4">
                                <p className="text-dourado text-4xl font-bold">03</p>
                                <p className="text-xl font-bold w-76">Antes e Depois com Excelência</p>
                            </div>
                            <div>
                                <p className="text-2xl w-92">Crie provas visuais irresistíveis que valorizam seu trabalho.</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-8 items-start">
                        <div className="flex flex-col gap-6 relative bottom-4">
                            <div className="flex gap-4 justify-end">
                                <p className="text-xl font-bold w-64 text-end">Roteiros Estratégicos (Script&Flow)</p>
                                <p className="text-dourado text-4xl font-bold">04</p>
                            </div>
                            <div>
                                <p className="text-2xl w-92 text-end">Nunca mais trave na hora de gravar.</p>
                            </div>
                        </div>
                        <div className="w-32 h-2 bg-marrom"></div>

                    </div>
                </div>

                {/* Terceira Linha */}
                <div className="flex mt-16 w-full justify-between">
                    <div className="flex gap-8 items-start">
                        <div className="w-32 h-2 bg-marrom"></div>
                        <div className="flex flex-col gap-6 relative bottom-4">
                            <div className="flex gap-4">
                                <p className="text-dourado text-4xl font-bold">05</p>
                                <p className="text-xl font-bold w-54">Iluminação e Cenários</p>
                            </div>
                            <div>
                                <p className="text-2xl w-92">Imagem que comunica sofisticação e autoridade.</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-8 items-start">
                        <div className="flex flex-col gap-6 relative bottom-4">
                            <div className="flex gap-4 justify-end">
                                <p className="text-xl font-bold w-64 text-end">Gravação Profissional com Celular</p>
                                <p className="text-dourado text-4xl font-bold">06</p>
                            </div>
                            <div>
                                <p className="text-2xl w-92 text-end">Vídeos com cara profissional, mesmo sem estúdio.</p>
                            </div>
                        </div>
                        <div className="w-32 h-2 bg-marrom"></div>

                    </div>
                </div>

                {/* Quarta Linha */}
                <div className="flex mt-16 w-full justify-between">
                    <div className="flex gap-8 items-start">
                        <div className="w-32 h-2 bg-marrom"></div>
                        <div className="flex flex-col gap-6 relative bottom-4">
                            <div className="flex gap-4">
                                <p className="text-dourado text-4xl font-bold">07</p>
                                <p className="text-xl font-bold w-76">Edição Rápida e Estratégica</p>
                            </div>
                            <div>
                                <p className="text-2xl w-92">Transforme seus vídeos em conteúdos prontos para encantar.</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-8 items-start">
                        <div className="flex flex-col gap-6 relative bottom-4">
                            <div className="flex gap-4 justify-end">
                                <p className="text-xl font-bold w-64 text-end">Publicação com Estratégia</p>
                                <p className="text-dourado text-4xl font-bold">08</p>
                            </div>
                            <div>
                                <p className="text-2xl w-92 text-end">Melhores horários, legendas e formatos que convertem.</p>
                            </div>
                        </div>
                        <div className="w-32 h-2 bg-marrom"></div>
                    </div>
                </div>
                <div className="flex mt-10 w-full justify-between items-center ">
                    <div className="w-92 h-2 bg-marrom"></div>
                    <p className="text-3xl text-dourado font-bold">Bônus – Métricas que Importam</p>
                    <div className="w-92 h-2 bg-marrom"></div>
                </div>
                <p className="text-2xl max-w-xl text-center mx-auto">
                    Aprenda a interpretar dados de forma simples e usar os números ao seu favor para atrair mais pacientes
                </p>
                <button className="bg-gradiente-dourado max-w-xl mx-auto text-black font-bold py-3 text-xl px-10 rounded-full mt-4 hover:scale-103 cursor-pointer transition-transform">Quero me posicionar no digital</button>
                <div className="flex gap-16 pt-6 mx-auto">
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
            </div>
        </div>
    )
}