


const Main = () => {
    return (
        <div className="min-h-screen bg-black text-white pt-32 px-6">

            {/* HERO */}
            <section className="text-center max-w-4xl mx-auto mb-20">
                <h1 className="text-5xl font-extrabold mb-6 leading-tight">
                    ЗНАХОДЬ <span className="text-yellow-400">ФІЛЬМИ</span>,{" "}
                    <span className="text-green-400">СЕРІАЛИ</span> ТА{" "}
                    <span className="text-pink-400">АКТОРІВ</span>
                </h1>

                <p className="text-lg text-gray-300">
                    Додавай улюблене та відкривай нове щодня 🤩
                </p>
            </section>

            {/* STATISTIC BLOCKS */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-20">

                <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 text-center hover:scale-105 hover:border-yellow-400 transition">
                    <h2 className="text-4xl font-bold text-yellow-400">100 000+</h2>
                    <p className="mt-2 text-gray-300">Фільмів у каталозі</p>
                </div>

                <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 text-center hover:scale-105 hover:border-green-400 transition">
                    <h2 className="text-4xl font-bold text-green-400">25 000+</h2>
                    <p className="mt-2 text-gray-300">Серіалів</p>
                </div>

                <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 text-center hover:scale-105 hover:border-blue-400 transition">
                    <h2 className="text-4xl font-bold text-blue-400">1 000 000+</h2>
                    <p className="mt-2 text-gray-300">Акторів</p>
                </div>

                <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 text-center hover:scale-105 hover:border-pink-400 transition">
                    <h2 className="text-4xl font-bold text-pink-400">50 млн+</h2>
                    <p className="mt-2 text-gray-300">Рейтингів користувачів</p>
                </div>
            </section>

            {/* FEATURES */}
            <section className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
                <div className="bg-gray-900 p-6 border border-gray-700 rounded-xl shadow-lg">
                    <h3 className="text-2xl font-bold mb-4 text-yellow-300">Cписки найкращих фільмів серіалів чи акторів</h3>
                    <p className="text-gray-300">
                        Відібрані фільми, серіали чи акторів у найкращих колекціях.
                    </p>
                </div>

                <div className="bg-gray-900 p-6 border border-gray-700 rounded-xl shadow-lg">
                    <h3 className="text-2xl font-bold mb-4 text-green-300">Дізнавайся першим</h3>
                    <p className="text-gray-300">
                        Отримуй свіжі релізи та найпопулярніші новинки цього тижня.
                    </p>
                </div>
            </section>


        </div>
    );
};

export default Main;