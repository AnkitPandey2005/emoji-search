import { useEffect, useState } from "react";
import MemeCard from "../components/MemeCard";

export default function Home() {
  const [memes, setMemes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => setMemes(data.data.memes))
      .catch((err) => console.error(err));
  }, []);

  const filteredMemes = memes.filter((meme) =>
    meme.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 mt-6">
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search memes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-1/2 px-4 py-2 border border-gray-300 rounded-l-lg outline-none"
        />
        <button className="bg-gray-800 text-white px-4 py-2 rounded-r-lg hover:bg-gray-700">
          🔍
        </button>
      </div>

      {filteredMemes.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredMemes.map((meme) => (
            <MemeCard key={meme.id} meme={meme} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 mt-10">No memes found 😅</p>
      )}
    </div>
  );
}
