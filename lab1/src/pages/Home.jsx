import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div 
      className="h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/wallpaper.jpg')" }}
    >
      <div className="text-center bg-black/50 p-10 rounded-2xl">
        <h1 className="text-5xl font-bold text-white mb-6">
          🐶 Welcome to Dog Breed Explorer
        </h1>
        <button 
          onClick={() => navigate("/explorer")}
          className="px-6 py-3 bg-yellow-400 text-black font-semibold text-lg rounded-xl shadow-md hover:bg-yellow-100 transition-colors duration-200"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}
