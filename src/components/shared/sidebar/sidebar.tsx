"use client"; // If using App Router
import { useState } from "react";
import Link from "next/link";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex fixed top-0 h-full">
      {/* Mobile menu button */}
      <button
        className="md:hidden p-4 text-gray-700 fixed top-4 left-0"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Sidebar */}
      <div
        className={`fixed md:static top-0 left-0 h-full bg-[burlywood] text-white w-64 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out`}
      >
        {isOpen &&
           <button className="block ml-auto mr-4 text-2xl mt-4" onClick={() => setIsOpen(!isOpen)}>x</button>
        }
        <nav className="p-4 space-y-2">
          <Link href="/" className="block hover:bg-gray-700 p-2 rounded">
            Home
          </Link>
          <Link href="/projects" className="block hover:bg-gray-700 p-2 rounded">
            Project
          </Link>
            <Link href="/animal-blog" className="block hover:bg-gray-700 p-2 rounded">
          Animal blog
          </Link>
           <Link href="/news" className="block hover:bg-gray-700 p-2 rounded">
            News
          </Link>
          <Link href="/contact" className="block hover:bg-gray-700 p-2 rounded">
            Contact
          </Link>
        </nav>
      </div>
{/* 
      Content area
      <main className="flex-1 p-4 md:ml-64">
        <h1 className="text-2xl font-bold">Welcome to the page!</h1>
        <p className="mt-2 text-gray-600">
          This is your main content area. Resize the screen to see the sidebar adapt.
        </p>
      </main> */}
    </div>
  );
}
