export default function MemeCard({ meme }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-3 hover:scale-105 transition-transform cursor-pointer">
      <img
        src={meme.url}
        alt={meme.name}
        className="w-full h-40 object-contain rounded-lg"
      />
      <h3 className="text-center font-semibold mt-2 text-gray-700">
        {meme.name}
      </h3>
    </div>
  );
}
