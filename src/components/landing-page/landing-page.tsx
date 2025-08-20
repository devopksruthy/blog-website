import Navbar from "../shared/navbar/navbar";

export default function LandingPage() {
  console.log(process.env.NEXT_PUBLIC_API_URL); // Log the environment variable for debugging
  return (
    <div
      className="h-[100vh]"
      style={{
        backgroundImage: "url('hero-1.jpg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="flex items-center justify-center h-full text-white text-center">
        <h1 className="text-7xl">
          Explore the world <br /> with exciting people
        </h1>
      </div>
    </div>
  );
}
