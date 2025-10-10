export default function Section1() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-around w-full mt-28 md:mt-20 md:pt-20 px-6 text-center md:text-left">
      <img
        src="/images/foto1.png"
        alt="Foto Luiza Lima"
        className="w-64 sm:w-80 md:w-[400px] lg:w-[500px] h-auto mb-10 md:mb-0"
      />

      <div className="flex flex-col items-center text-center md:mt-10 lg:mt-24 max-w-3xl sm:px-6 md:px-0">
        <h1 className="font-titulo text-xl sm:text-2xl md:text-2xl leading-snug">
          Técnica atrai no resultado. Conteúdo atrai na decisão.
        </h1>

        <div className="mt-6 sm:mt-8 px-2 sm:px-0">
          <p className="text-base sm:text-lg md:text-xl mt-4">
            Você domina a técnica, mas sua agenda não reflete isso. Enquanto
            isso, profissionais com menos preparo atraem pacientes.
          </p>
          <p className="text-base sm:text-lg md:text-xl mt-6 text-center">
            A decisão da paciente acontece antes do agendamento e o{" "}
            <span className="font-bold">Instagram</span> é o novo cartão de visitas.
            Ele comunica em silêncio
          </p>
        </div>

        <div className="flex flex-wrap md:flex-nowrap justify-center md:justify-start gap-6 sm:gap-8 pt-10 sm:pt-12">
          <div className="font-titulo flex items-center justify-center bg-marrom py-3 sm:py-4 px-8 sm:px-10 text-lg sm:text-xl rounded-full shadow-xl">
            Autoridade
          </div>
          <div className="font-titulo flex items-center justify-center bg-marrom py-3 sm:py-4 px-8 sm:px-10 text-lg sm:text-xl rounded-full shadow-xl">
            Profissional
          </div>
          <div className="font-titulo flex items-center justify-center bg-marrom py-3 sm:py-4 px-8 sm:px-10 text-lg sm:text-xl rounded-full shadow-xl">
            Segurança
          </div>
        </div>

        <p className="text-base sm:text-lg md:text-xl pt-10 sm:pt-12 text-center max-w-xl">
          Se você não aparece, alguém menos capacitada ocupa o espaço.
        </p>
      </div>
    </section>
  );
}
