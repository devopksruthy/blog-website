export default function Navbar() {
  return (
    <nav className="p-8 border-b border-solid border-[burlywood] ml-8  md:ml-60 ">
      <div className="container mx-auto flex justify-between items-center">
        <img src="/logo.png" alt="blog logo" className=" w-14" />
        <ul className="flex space-x-4">
          <li>
            <a href="/" className="text-grey-800 hover:text-gray-300">
              Home
            </a>
          </li>
          <li>
            <a href="/projects" className="text-grey-800 hover:text-gray-300">
             Projects
            </a>
          </li>
          <li>
            <a href="/contact" className="text-grey-800 hover:text-gray-300">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
