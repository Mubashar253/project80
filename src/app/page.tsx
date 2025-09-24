import Image from "next/image";
import Navbar from "./components/page";

export default function HomePage() {
  return (
    <main className="bg-gray-950 text-white">
      <Navbar />

      {/* Home Section */}
      <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-6xl font-extrabold text-blue-400 mb-4">
          Welcome to My Portfolio 🚀
        </h1>
        <p className="text-lg text-gray-300">
          Hi, I’m <span className="text-blue-300 font-bold">Mubashar Hassan</span>.  
          I build VIP & International Projects using Next.js.
        </p>
        <div className="mt-6">
          <Image
            src="/hassan.jpg" // ✅ apni pic public folder me rakho
            alt="Mubashar Hassan"
            width={250}
            height={250}
            className="rounded-full border-4 border-blue-400 shadow-lg"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="h-screen flex justify-center items-center bg-gray-900">
        <h2 className="text-4xl font-semibold text-green-400">About Me</h2>
      </section>

      {/* Services Section */}
      <section id="services" className="h-screen flex justify-center items-center bg-gray-800">
        <h2 className="text-4xl font-semibold text-yellow-400">My Services</h2>
      </section>

      {/* Contact Section */}
      <section id="contact" className="h-screen flex flex-col justify-center items-center bg-gray-900">
        <h2 className="text-4xl font-semibold text-pink-400">Contact Me</h2>
        <p className="mt-4 text-gray-300">📧 hassanmubashar101@gmail.com</p>
        <p className="text-gray-300">📱 03472750600</p>
      </section>
    </main>
  );
}