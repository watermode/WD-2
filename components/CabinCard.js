import Link from "next/link";

export default function CabinCard({ cabin }) {

  const {
    id,
    name,
    maxCapacity,
    regularPrice,
    discount,
    image
  } = cabin;

  return (
    <article className="border border-primary-800 rounded overflow-hidden">

      <div className="h-56 bg-primary-950">
        {image &&
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
        }
      </div>

      <div className="p-5">

        <h3 className="text-accent-500 text-2xl mb-2">
          {name}
        </h3>

        <p className="text-primary-300 mb-3">
          For up to {maxCapacity} guests
        </p>

        <div className="flex justify-between items-center">

          {discount > 0 ? (
            <>
              <span className="text-xl font-bold">
                ${regularPrice - discount}
              </span>

              <span className="line-through text-primary-500">
                ${regularPrice}
              </span>
            </>
          ) : (
            <span className="text-xl font-bold">
              ${regularPrice}
            </span>
          )}

          <Link
            href={`/cabins/${id}`}
            className="text-accent-500 underline"
          >
            Details
          </Link>

        </div>

      </div>

    </article>
  );
}
