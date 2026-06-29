import Image from "next/image";


const produits = [
  { id: 1, nom: "Ordinateur Portable", prix: "800€" },
  { id: 2, nom: "Souris Sans Fil", prix: "25€" },
  { id: 3, nom: "Clavier Mécanique", prix: "70€" },
];

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-8">Ma Boutique en Ligne</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {produits.map((p) => (
          <div key={p.id} className="border p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <h2 className="text-2xl font-semibold">{p.nom}</h2>
            <p className="text-gray-500 text-lg mb-4">{p.prix}</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Voir détails
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}