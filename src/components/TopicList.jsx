import TopicCard from "./TopicCard";

function TopicList({
  topics,
  savedTopics,
  onToggleSave,
  notes,
  onUpdateNote
}) {
  if (!Array.isArray(topics)) return null;

  return (
    <div className="row g-4 mt-3">
      {topics.map((topic) => (
        <TopicCard
          key={topic.id}
          topic={topic}
          isSaved={savedTopics.includes(topic.id)}
          onToggleSave={onToggleSave}
          note={notes[topic.id] || ""}
          onUpdateNote={onUpdateNote}
        />
      ))}
    </div>
  );
}

export default TopicList;
