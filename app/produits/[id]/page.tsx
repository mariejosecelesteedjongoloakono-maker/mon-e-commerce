export default function ProduitPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Détails du produit n°{params.id}</h1>
      <p className="mt-4">Ceci est la fiche technique du produit sélectionné.</p>
    </div>
  );
}

