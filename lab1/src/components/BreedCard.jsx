export default function BreedCard({ name, description, life, weight, hypoallergenic, image }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-200">
      <img src={image} alt={name} className="h-70 w-full object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">{name}</h2>
        <p className="text-gray-600 text-sm mb-2">{description || "No description available."}</p>
        <p><span className="font-bold">Lifespan:</span> {life}</p>
        <p><span className="font-bold">Weight:</span> {weight}</p>
        <p><span className="font-bold">Hypoallergenic:</span> {hypoallergenic}</p>
      </div>
    </div>
  );
}
