import { CircleCheck } from "lucide-react";

export default function Section3() {
    return (
        <div className="flex items-center flex-col pt-28 ">
            <img src="/images/foto2.png" alt="Foto Luiza Lima" width={400} height={400} className="w-full"/>
            <h1 className="font-titulo mt-16 text-4xl">A Mentora Por Trás do Método</h1>
            <p className="max-w-7xl mt-8 text-center text-2xl">Sou a Dra. Luiza Lima, Biomédica Esteta e Estrategista de Conteúdo, conhecida como a Dra. do Marketing. Depois de anos atuando com harmonização facial, percebi que dominar a técnica não basta, quem não aparece, perde pacientes. Transformei essa experiência em um método exclusivo que ajuda doutoras a lotarem a agenda e se tornarem referência no digital.Pronta para atrair pacientes que valorizam seu trabalho?</p>
            <div>
                <div className="flex mt-16 mb-28">
                    <div className="flex items-center">
                        <div className="p-5 flex items-center justify-center border-3 left-10 relative border-marrom bg-white text-white rounded-full">
                            <CircleCheck className="text-marrom inline z-10" size={44} strokeWidth={1}/>
                        </div>
                        <div className="pl-16 pr-5 py-8 bg-marrom text-white max-w-xl">
                            <p className="text-2xl">Mentorando doutoras em todo o Brasil a se posicionarem com autoridade</p>
                        </div>
                    </div>
                    <div className="flex items-center">
                        <div className="p-5 flex items-center justify-center border-3 left-10 relative border-marrom bg-white text-white rounded-full">
                            <CircleCheck className="text-marrom inline z-10" size={44} strokeWidth={1}/>
                        </div>
                        <div className="pl-16 pr-5 py-8 bg-marrom text-white max-w-xl">
                            <p className="text-2xl">Especialista em transformar técnica em presença digital estratégica</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}