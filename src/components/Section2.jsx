export default function Section2() {

    return (
        <section className="flex flex-col items-center mt-28 text-center">
            <h1 className="font-titulo text-xl sm:text-2xl md:text-2xl">
                O Método
            </h1>

            <p className="text-base sm:text-lg md:text-xl mt-8 max-w-4xl px-10">
                O Feed&Flow é o curso completo para a Dra. que já domina a estética
                avançada, mas ainda não domina o feed.
                E os resultados que você terá são:
            </p>

            <div className="flex flex-col gap-12 md:gap-2 pt-10 md:pt-16 w-full">
                {/* 1 */}
                <div className="bg-marrom py-4 px-12 rounded-r-full shadow-lg max-w-lg text-center text-lg leading-relaxed self-start mr-4">
                    Criar conteúdos que posicionam sua autoridade.
                </div>

                {/* 2 */}
                <div className="bg-marrom py-4 px-12 rounded-l-full shadow-lg max-w-lg text-center text-lg leading-relaxed self-end ml-4">
                    Atrair pacientes ideais de forma estratégica, constante e previsível.
                </div>

                {/* 3 */}
                <div className="bg-marrom py-4 px-12 rounded-r-full shadow-lg max-w-lg text-center text-lg leading-relaxed self-start mr-4">
                    Construir uma imagem digital que flui com sua verdade.
                </div>

                {/* 4 */}
                <div className="bg-marrom py-4 px-12 rounded-l-full shadow-lg max-w-lg text-center text-lg leading-relaxed self-end ml-4">
                    Registrar seus resultados com alto nível de excelência.
                </div>
            </div>
        </section >
    );
}
