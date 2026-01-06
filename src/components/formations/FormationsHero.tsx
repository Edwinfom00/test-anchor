export function FormationsHero() {
    return (
        <section className="relative bg-linear-to-br from-primary to-primary-dark text-white overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.05] bg-size-[20px_20px]" />

            <div className="container-custom relative">
                <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6 py-20">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold max-w-4xl text-balance">
                        Nos Formations
                    </h1>

                    <p className="text-lg md:text-xl text-white/90 max-w-2xl text-balance">
                        Des formations innovantes conçues par des <strong>experts certifiés et expérimentés</strong>,
                        pour développer vos compétences et celles de vos équipes
                    </p>
                </div>
            </div>
        </section>
    );
}
