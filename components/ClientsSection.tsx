'use client';

const ClientsSection = () => {
    // Simple text-based placeholders for logos
    const clients = ["LSO", "Cypher Media", "Udayon", "IND_GOV", "RINKI_Jewellers"];

    return (
        <section id="clients" className="py-20 bg-gray-900">
            <div className="container mx-auto max-w-6xl px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-white">Trusted By</h2>
                    <p className="text-gray-400 mt-2">I've had the pleasure of working with these amazing companies.</p>
                </div>
                {/* --- UPDATED LINE --- */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center">
                    {clients.map((client, index) => (
                        <div key={index} className="flex justify-center">
                            {/* --- UPDATED LINE --- */}
                            <p className="text-gray-400 text-2xl sm:text-3xl font-semibold opacity-60 hover:opacity-100 transition-opacity">
                                {client}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClientsSection;