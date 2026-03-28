import Cabin from "@/app/_components/Cabin";
import Reservation from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";
import { getCabin, getCabins } from "@/app/_lib/data-service";
import { Suspense } from "react";


export async function generateMetadata({ params }) {
  const { name } = await getCabin(params.cabinId)

  return {
    title: `Cabin ${name}`,
    description: `Discover the beauty of the Dolomites with a stay at Cabin ${name}. Experience breathtaking views, cozy comfort, and unforgettable memories in this mountain paradise. Book your stay today!`,
  }
}

export async function generateStaticParams() {
  const cabins = await getCabins();

  return cabins.map(cabin => {
    return { cabinId: String(cabin.id) }
  })
}


export default async function Page({ params }) {


  const cabin = await getCabin(params.cabinId)

  const { id, name, maxCapacity, regularPrice, discount, image, description } = cabin;

  return (
    <div className="max-w-6xl mx-auto mt-8">
      <Cabin cabin={cabin} />
      <div>
        <h2 className="text-5xl mb-10 text-accent-400 font-semibold text-center">
          Reserve {name} today. Pay on arrival.
        </h2>

        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin} />
        </Suspense>


      </div>
    </div>
  );
}