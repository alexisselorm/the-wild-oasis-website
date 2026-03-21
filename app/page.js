import Link from "next/link";

const Home = () => {
  return (
    <div>
      Home Welcome to the Wild Oasis!
      <Link href="/cabins">Explore our cabins</Link>
    </div>
  );
};

export default Home;