import { Ban, CircleCheck } from "lucide-react";

export default function Section7() {
    return (
        <div className="flex justify-center items-center flex-col pt-52">
            <h1 className="font-titulo text-4xl">Para quem é este curso</h1>
            <div className="flex gap-20 pt-20 max-w-5xl">
                <div>
                    <p className="text-xl text-center font-semibold">É para você se</p>
                    <ul className="list-inside pt-10 space-y-4">
                        <li className="flex items-center gap-3"><CircleCheck className="text-[#339A43] inline" size={24} strokeWidth={1}/>  Já domina a técnica, mas sente que sua agenda não reflete sua capacidade</li>
                        <li className="flex items-center gap-3"><CircleCheck className="text-[#339A43] inline" size={24} strokeWidth={1}/>  Quer transformar seu Instagram em uma vitrine de autoridade</li>
                        <li className="flex items-center gap-3"><CircleCheck className="text-[#339A43] inline" size={24} strokeWidth={1}/>  Busca pacientes que valorizam seu trabalho, sem disputar por preço</li>
                    </ul>
                </div>
                <div className="h-80 w-[2px] flex items-center justify-center">
                    <div className="h-[60%] w-[2px] bg-white">

                    </div>
                </div>
                <div>
                    <p className="text-xl text-center font-semibold">Não é para você se</p>
                    <ul className="list-disc list-inside pt-10 space-y-4">
                        <li className="flex items-center gap-3"><Ban className="text-[#F61313] inline" size={24} strokeWidth={1}/>  Já domina a técnica, mas sente que sua agenda não reflete sua capacidade</li>
                        <li className="flex items-center gap-3"><Ban className="text-[#F61313] inline" size={24} strokeWidth={1}/>  Quer transformar seu Instagram em uma vitrine de autoridade</li>
                        <li className="flex items-center gap-3"><Ban className="text-[#F61313] inline" size={24} strokeWidth={1}/>  Busca pacientes que valorizam seu trabalho, sem disputar por preço</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}