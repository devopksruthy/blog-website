import Like from "@/components/Like/like";

export default async function AnimalBlogPage() {
  const res = await fetch("https://some-random-api.com/animal/red_panda", {
    next: { revalidate: 50 },
  });
  const data = await res.json();

  return (
    <div className="px-8">
     
      <img src={data.image} alt="dog" width={300} className="w-[85%] mx-auto my-12 rounded-4xl" />
          <h1 className="text-2xl mb-12">{data.fact}</h1>
    </div>
  );
}