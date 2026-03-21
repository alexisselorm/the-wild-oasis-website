import Counter from "../_components/Counter";


const Page = async () => {

  const data = await fetch("https://jsonplaceholder.typicode.com/users")
  const jsonData = await data.json()

  console.log(jsonData);

  return (
    <div>
      {jsonData.map((item) => (
        <ul key={item.id}>
          <li>{item.name}</li>
        </ul>
      ))}
      <Counter />
    </div>
  );
};

export default Page;