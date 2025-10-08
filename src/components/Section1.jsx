export default function Section1() {
    return (
        <div className="flex pt-20 w-full justify-around">
            <img src="/images/foto1.png" alt="Foto Luiza Lima" width={500} height={500} />
            <div className="flex items-center text-center mt-24 flex-col ">
                <h1 className="font-titulo text-4xl max-w-3xl">Técnica atrai no resultado. Conteúdo atrai na decisão.</h1>
                <div className="mt-8 max-w-3xl">
                    <p className="text-2xl mt-6 text-center">
                        Você domina a técnica, mas sua agenda não reflete isso. Enquanto isso, profissionais com menos preparo atraem pacientes.
                    </p>
                    <p className="text-2xl mt-6 text-center">
                        A decisão da paciente acontece antes do agendamento e o <span className="font-bold">Instagram</span> é o novo cartão de visitas.
                        <br/>Ele comunica em silêncio
                    </p>
                </div>
                <div className="flex gap-10 pt-12">
                    <div className="font-titulo flex items-center justify-center bg-marrom py-4 pt-5 text-xl px-10 rounded-full shadow-xl">Autoridade</div>
                    <div className="font-titulo flex items-center justify-center bg-marrom py-4 pt-5 text-xl px-10 rounded-full shadow-xl">Profissional</div>
                    <div className="font-titulo flex items-center justify-center bg-marrom py-4 pt-5 text-xl px-10 rounded-full shadow-xl">Segurança</div>
                </div>
                <p className="text-2xl pt-12 text-center max-w-xl">
                    Se você não aparece, alguém menos capacitada ocupa o espaço.
                </p>
            </div>
        </div>
    )
}