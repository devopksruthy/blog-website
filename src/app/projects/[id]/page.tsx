"use client";

import Like from "@/components/Like/like";
import { fetchDetails } from "@/lib/api";



import { useState, useEffect } from "react";

export default function ProjectList({ params }: { params: { id: string } }) {
  const [isDark, setIsDark] = useState(false);
  const [project, setProject] = useState<any>(null);
  const [bgColor, setBgColor ]= useState("white")
  

  // Fetch details client-side (or you can fetch server-side & pass as props)
  useEffect(() => {
    async function loadData() {
      const data = await fetchDetails(params.id);
      setProject(data);
    }
    loadData();
  }, [params.id]);

  if (!project) return <p>Loading...</p>;
function changeColor () {
    const color = ["red","blue","green"];
let randaomColor = Math.floor(Math.random()*3);
if (color[randaomColor] === bgColor)  {
    randaomColor = Math.floor(Math.random()*3);
}
setBgColor(color[randaomColor])
}
  return (
    <div
      className="min-h-screen transition-colors duration-500 text-black"
      style={{backgroundColor: bgColor}}
    >
      <ol>
        <li className="p-4">
           <h2 className="text-2xl font-bold uppercase ">{project.title}</h2>
          <img
            src="/project_1.jpg"
            alt="blog image"
            className="w-[90%] mx-auto my-20"
          />
         
          <p className="mt-12">{project.body}</p>

          {/* Pass callback to Like */}
          <Like onToggle={()=>changeColor()} />
        </li>
      </ol>
    </div>
  );
}
