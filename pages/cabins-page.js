import { getCabins } from "../data-service";
import CabinCard from "../components/CabinCard";

export default async function Page() {
  const cabins = await getCabins();

  return (
    <main className="container">
      <h1 className="text-4xl font-semibold mb-8">
        Available Cabins
      </h1>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
        {cabins.map(cabin => (
          <CabinCard
            key={cabin.id}
            cabin={cabin}
          />
        ))}
      </div>
    </main>
  );
}
