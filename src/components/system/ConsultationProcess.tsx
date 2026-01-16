export interface ConsultationProcessProps extends Record<string, unknown> {
  title: string;
  steps: {
    num: number;
    title: string;
    desc: string;
  }[];
}

export default function ConsultationProcess(props: ConsultationProcessProps) {
  const { title, steps } = props;

  return (
    <section className="how-it-works py-12 md:py-20" id="how-it-works">
      <div>
        <h2
          className="text-3xl md:text-4xl mb-8 md:mb-12 text-center"
          style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
        >
          {title}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step) => (
            <div key={step.num} className="text-center">
              <div
                className="w-14 h-14 md:w-16 md:h-16 bg-[#e6b591] rounded-full flex items-center justify-center text-white text-xl md:text-2xl mx-auto mb-4"
                style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
              >
                {step.num}
              </div>
              <h3
                className="text-lg md:text-xl mb-3"
                style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
              >
                {step.title}
              </h3>
              <p
                className="text-sm md:text-base text-gray-600"
                style={{ fontFamily: "'Rethink Sans', sans-serif" }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
