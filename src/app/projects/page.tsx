import { fetchPosts } from "@/lib/api";
import Link from "next/link";

interface Post {
  id: number;
  title: string;
  body: string;
}

export default async function ContactPage() {
  const posts = await fetchPosts();
  const api_url = process.env.NEXT_PUBLIC_JSON_URL;
  return (
    <div className="p-4">
      <h1 className="text-5xl text-[burlywood] text-center my-4"> Contact page</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mt-8">
        {posts.slice(0, 10).map((post:any) => (
          <div
            key={post.id}
            className="text-capt max-w-sm p-6 bg-white border border-[burlywood] rounded-lg  text-gray-900 shadow-sm"
          >
            <Link  href={`projects/${post.id}`} className="mb-2 text-2xl font-bold tracking-tight uppercase text-gray-900 first-letter:uppercase">
              {post.title}
            </Link>

            <p className="mb-3 font-normal text-gray-700 mt-1">{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
