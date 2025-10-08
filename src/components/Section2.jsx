export default function Section2() {
    return (
        <div className="flex items-center flex-col pt-28 ">
            <h1 className="font-titulo text-4xl">O Método</h1>
            <p className="text-2xl mt-10 max-w-3xl text-center">O Feed&Flow é o curso completo para a Dra. que já domina a estética avançada, mas ainda não domina o feed.
                <br />E os resultados que você terá são:</p>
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