export default function PhotoCard({ photo, favourites, dispatch }) {

  const isFav = favourites.includes(photo.id);

  const toggleFav = () => {
    dispatch({ type: "TOGGLE_FAV", payload: photo.id });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">

      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-56 object-cover"
      />

      <div className="flex justify-between items-center p-3">

        <p className="text-sm font-medium">{photo.author}</p>

        <button onClick={toggleFav}>
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>
    </div>
  );
}