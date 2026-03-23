import ComentCard from "./components/card/ComentCard";

export default async function Home() {
  const respons = await fetch("https://jsonplaceholder.typicode.com/posts");
  const coments = await respons.json()

  return (
    <>
      <h1 className="bg-fuchsia-400">Hallo World!</h1>
      <div className="flex flex-wrap gap-y-8 justify-between mt-10">
        {coments.map(
          (coment: any, i: number) => (
          <ComentCard key={i} coment={coment}/>
        ))}
      </div>
    </>
  );
}
