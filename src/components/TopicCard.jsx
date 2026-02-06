function TopicCard({ topic, isSaved, onToggleSave }) {
  return (
    <div className="col-md-4">
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex flex-column">
          {/* Category badge */}
          {topic.trend && (
            <span
              className={`badge mb-2 ms-2 ${
                topic.trend === "trending"
                  ? "bg-danger"
                  : topic.trend === "important-now"
                    ? "bg-warning text-dark"
                    : "bg-secondary"
              }`}
            >
              {topic.trend === "trending"
                ? "🔥 Trending"
                : topic.trend === "important-now"
                  ? "⭐ Important Now"
                  : "🕰 Evergreen"}
            </span>
          )}

          {/* Title */}
          <h5 className="card-title">{topic.title}</h5>

          {/* Description */}
          <p className="card-text text-muted flex-grow-1">
            {topic.description}
          </p>

          {/* Save Button */}
          <button
            className={`btn btn-sm ${
              isSaved ? "btn-success" : "btn-outline-success"
            }`}
            onClick={() => onToggleSave(topic.id)}
          >
            {isSaved ? "Saved ✓" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TopicCard;
