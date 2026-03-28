
import { getCabins } from "../_lib/data-service";
import CabinCard from "./CabinCard";
const CabinList = async ({ filter }) => {

  const cabins = await getCabins();


  if (cabins.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-primary-200">No cabins available</h2>
      </div>
    );
  }

  let displayedCabins;
  if (filter === "all") {
    displayedCabins = cabins;
  }
  else if (filter === "small") {
    displayedCabins = cabins.filter(cabin => cabin.maxCapacity <= 3);
  }
  else if (filter === "medium") {
    displayedCabins = cabins.filter(cabin => cabin.maxCapacity >= 4 && cabin.maxCapacity <= 7);
  }
  else if (filter === "large") {
    displayedCabins = cabins.filter(cabin => cabin.maxCapacity >= 8);
  }

  return (
    <div>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
        {displayedCabins?.map((cabin) => (
          <CabinCard cabin={cabin} key={cabin.id} />
        ))}
      </div>

    </div>
  );
};

export default CabinList;