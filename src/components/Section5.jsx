export default function Section5() {
    return (
        <div className="flex justify-center items-center flex-col pt-28">
            <p className="text-2xl max-w-5xl text-center mx-auto">
                Ao se matricular, você recebe um pacote de ferramentas e experiências de presente que aceleram seus resultados:
            </p>

             <div className="flex mt-16 w-full justify-between">
                <div className="flex flex-col gap-20">
                    <div className="bg-marrom text-white py-4 px-8 max-w-xl rounded-r-full">
                        <p className="text-2xl text-center">Criar conteúdos que posicionam sua autoridade.</p>
                    </div>
                    <div className="bg-marrom text-white py-6 px-14 max-w-2xl rounded-r-full">
                        <p className="text-2xl text-center">Atrair pacientes ideais de forma estratégica, constante e previsível.</p>
                    </div>
                </div>
                <div className="flex flex-col gap-20 pt-28">
                    <div className="bg-marrom text-white py-6 px-14 max-w-2xl rounded-l-full">
                        <p className="text-2xl text-center">Construir uma imagem digital que flui com sua verdade.</p>
                    </div>
                    <div className="bg-marrom text-white py-6 px-14 max-w-2xl rounded-l-full">
                        <p className="text-2xl text-center">Registrar seus resultados com  <br/> excelência.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}