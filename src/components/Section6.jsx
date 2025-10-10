import { CircleCheck } from "lucide-react";

export default function Section6() {
    return (
        <div className="flex justify-center items-center flex-col pt-52">
            <h1 className="font-titulo text-4xl">Benefícios Reais para VOCê</h1>
            <p className="text-2xl mt-8">Ao final do Feed&Flow, você terá:</p>
            <div className="grid grid-cols-2 grid-rows-2 gap-x-24 gap-y-12 mt-16">
                <div className="flex flex-col items-center justify-center gap-4 bg-marrom rounded-t-[50px] px-10 py-5">
                    <CircleCheck className="text-white inline" size={40} strokeWidth={1}/>
                    <p className="text-xl text-center w-74">Um feed que comunica sua autoridade e diferenciais</p>
                </div>
                <div className="flex flex-col items-center justify-center gap-4 bg-marrom rounded-t-[50px] px-10 py-5">
                    <CircleCheck className="text-white inline" size={40} strokeWidth={1}/>
                    <p className="text-xl text-center w-74">Um calendário de conteúdo estratégico, sem postagens soltas</p>
                </div>
                <div className="flex flex-col items-center justify-center gap-4 bg-marrom rounded-t-[50px] px-10 py-5">
                    <CircleCheck className="text-white inline" size={40} strokeWidth={1}/>
                    <p className="text-xl text-center w-74">Pacientes ideais te procurando todos os dias</p>
                </div>
                <div className="flex flex-col items-center justify-center gap-4 bg-marrom rounded-t-[50px] px-10 py-5">
                    <CircleCheck className="text-white inline" size={40} strokeWidth={1}/>
                    <p className="text-xl text-center w-74">Mais confiança para se posicionar como referência no digital</p>
                </div>
            </div>
        </div>
    )
}