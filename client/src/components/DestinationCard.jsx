import "./DestinationCard.css";
import truncateDescription from "../utils/truncateDescription";

function DestinationCard({ trip, onTagClick }) {
  const { title, url, description, photos, tags } = trip;

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(url);
  };

  return (
    <article className="destination-card">
      <img
        className="destination-card__main-image"
        src={photos[0]}
        alt={title}
      />

      <div className="destination-card__content">
        <h2 className="destination-card__title">{title}</h2>

        <p className="destination-card__description">
          {truncateDescription(description)}{" "}
          <a
            className="destination-card__read-more"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            อ่านต่อ
          </a>
        </p>

        <p className="destination-card__tags">
          หมวด -{" "}
          {tags.map((tag, index) => (
            <span key={tag}>
              {index > 0 && " "}
              <button
                type="button"
                className="destination-card__tag"
                onClick={() => onTagClick(tag)}
              >
                {tag}
              </button>
            </span>
          ))}
        </p>

        <div className="destination-card__gallery">
          {photos.slice(1, 4).map((photo) => (
            <img
              key={photo}
              className="destination-card__gallery-image"
              src={photo}
              alt=""
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        className="destination-card__link-btn"
        onClick={handleCopyLink}
        aria-label="Copy link"
      >
        🔗
      </button>
    </article>
  );
}

export default DestinationCard;
