
import { getCabins } from "../_lib/data-service";
import CabinCard from "./CabinCard";
const CabinList = async () => {

  const cabins = await getCabins();
  console.log(cabins);

  if (cabins.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-primary-200">No cabins available</h2>
      </div>
    );
  }

  return (
    <div>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
        {cabins.map((cabin) => (
          <CabinCard cabin={cabin} key={cabin.id} />
        ))}
      </div>

    </div>
  );
};

export default CabinList;