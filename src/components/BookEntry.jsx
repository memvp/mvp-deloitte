import { useState } from "react";

/**
 * BookEntry - Component for displaying a book with title, description and image
 *
 * @param {Object} props
 * @param {string} props.title - The book title (required)
 * @param {string} [props.description] - The book description (optional)
 * @param {string} [props.imageUrl] - URL for the book cover image (optional)
 */

const BookEntry = ({ title, description, imageUrl }) => {
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(false);
  const [imageError, setImageError] = useState(false);

  const showPlaceholder = !imageUrl || imageError;

  return (
    <article
      style={{
        background: "#fafafa",
        border: "1px solid #999",
        borderRadius: "1rem",
        padding: "1rem",
      }}
      aria-label={`${title}`}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
        {/* Image */}
        <div style={{ flexShrink: 0, width: "120px", height: "180px" }}>
          {showPlaceholder ? (
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "#999",
                borderRadius: ".5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "3rem",
              }}
              role="img"
              aria-label="Book cover placeholder"
            >
              📖
            </div>
          ) : (
            <img
              src={imageUrl}
              alt={`${title}`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: ".5rem",
              }}
              onError={() => setImageError(true)}
              loading="lazy"
              draggable="false"
            />
          )}
        </div>

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "1.5rem",
                fontWeight: "bold",
              }}
            >
              {title}
            </h1>

            {description && isDescriptionVisible && (
              <p
                id={`description-${title}`}
                style={{
                  marginTop: "0.75rem",
                  color: "#4a4a4a",
                }}
              >
                {description}
              </p>
            )}

            {!description && (
              <p
                style={{
                  marginTop: ".75rem",
                }}
              >
                😔 No description available.
              </p>
            )}
          </div>
          {description && (
            <div style={{ marginTop: "1rem", display: "inline-block" }}>
              <button
                style={{
                  border: "1px solid #00f",
                  color: "black",
                  background: "white",
                  padding: "1rem 2rem",
                  borderRadius: ".5rem",
                  cursor: "pointer",
                }}
                type="button"
                onClick={() => setIsDescriptionVisible(!isDescriptionVisible)}
                aria-expanded={isDescriptionVisible}
                aria-controls={`description-${title}`}
              >
                {isDescriptionVisible ? "Hide" : "View"} Description
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default BookEntry;
