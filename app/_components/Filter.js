"use client"

import { useRouter, useSearchParams } from "next/navigation";


const Filter = () => {
  const searchParams = useSearchParams();
  const router = useRouter();


  function handleFilterChange(newFilter) {
    const params = new URLSearchParams(searchParams);
    params.set("capacity", newFilter);
    router.push(`?${params.toString()}`, { scroll: false });
  }

  const activeFilter = searchParams.get("capacity") || "all";

  return (
    <div className="border border-primary-800 flex">
      <Button
        onClick={() => handleFilterChange("all")}
        isActive={activeFilter === "all"}
      >
        All Cabins
      </Button>
      <Button
        onClick={() => handleFilterChange("small")}
        isActive={activeFilter === "small"}
      >
        1-3 Guests
      </Button>
      <Button
        onClick={() => handleFilterChange("medium")}
        isActive={activeFilter === "medium"}
      >
        4-7 Guests
      </Button>
      <Button
        onClick={() => handleFilterChange("large")}
        isActive={activeFilter === "large"}
      >
        8-12 Guests
      </Button>
    </div>
  );
};

function Button({ children, onClick, isActive }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 ${isActive ? "bg-primary-700 text-primary-50" : "bg-primary-600 text-primary-100 hover:bg-primary-700"}`}
    >
      {children}
    </button>
  );
}

export default Filter;