import { getCabin } from "../../data-service";

export default async function Page({ params }) {

  const cabin = await getCabin(params.cabinId);

  if (!cabin) return <p>Cabin not found</p>;

  return (
    <main className="container">
      <h1 className="text-4xl mb-6">{cabin.name}</h1>

      <img
        src={cabin.image}
        alt={cabin.name}
        className="w-full max-h-96 object-cover mb-6 rounded"
      />

      <p className="text-lg mb-4">
        Max guests: {cabin.maxCapacity}
      </p>

      <p className="text-xl">
        Price per night: ${cabin.regularPrice}
      </p>
    </main>
  );
}
