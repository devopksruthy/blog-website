
const JSON_URL = process.env.NEXT_PUBLIC_JSON_URL;

export async function fetchPosts() {
    const res = await fetch(`${JSON_URL}/posts`, { cache: "no-store" });
    const array = await res.json();
    if (!res.ok) throw new Error("Failed to fecth posts");
    return array
}

export async function fetchDetails (id:string) {
    const res = await fetch( `${JSON_URL}/posts/${id}`, { cache : "no-store"});
    const response = await res.json();
    if(!res.ok) throw new Error("failed to fetch details");
    return response;
}