import { CiBookmark } from "react-icons/ci";
import { FaStar, FaEye, FaShareAlt } from "react-icons/fa";

const NameCard = ({ news }) => {
  const {
    title,
    rating,
    total_view,
    author,
    thumbnail_url,
    details,
    tags,
  } = news;

  const formattedDate = new Date(news.author.published_date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "short", day: "numeric" }
  );

  return (
    <div className="card w-full bg-base-100 shadow-lg rounded-xl border border-gray-200 hover:shadow-xl transition-all duration-300">
      {/* Author */}
      <div className="flex items-center justify-between px-4 pt-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-sm">{author.name}</h3>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <div className="flex gap-1.5 items-center">
            <CiBookmark className="text-gray-500 hover:text-primary cursor-pointer" size={22}></CiBookmark>
            <FaShareAlt className="text-gray-500 hover:text-primary cursor-pointer" />
        </div>
      </div>

      {/* Image */}
      <figure className="px-4 pt-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl w-full h-48 object-cover"
        />
      </figure>

      {/* Content */}
      <div className="card-body px-4">
        <h2 className="card-title text-lg font-semibold leading-snug">
          {title}
        </h2>
        <p className="text-sm text-gray-600 line-clamp-3">
          {details.slice(0, 150)}...
        </p>

        {/* Tags */}
        <div className="text-xs text-gray-500 mt-1">
          <span className="font-semibold">Tags:</span> {tags.join(", ")}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-200 mt-3">
          <div className="flex items-center gap-2">
            <div className="flex text-warning">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={i < rating.number ? "text-warning" : "text-gray-300"}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">{rating.number.toFixed(1)}</span>
          </div>

          <div className="flex items-center gap-1 text-gray-500">
            <FaEye />
            <span className="text-sm">{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NameCard;
