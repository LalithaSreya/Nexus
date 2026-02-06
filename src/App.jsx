import { useState, useEffect } from "react";
import paths from "./data/paths";
import PathSelector from "./components/PathSelector";
import TopicList from "./components/TopicList";

function App() {
  /* ---------------- STATES ---------------- */
  const [selectedPathId, setSelectedPathId] = useState(null);
  const [savedTopics, setSavedTopics] = useState([]);
  const [notes, setNotes] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("all");

  /* ---------------- LOAD FROM LOCAL STORAGE ---------------- */

  useEffect(() => {
    const storedSaved = JSON.parse(localStorage.getItem("nexus-saved"));
    if (Array.isArray(storedSaved)) {
      setSavedTopics(storedSaved);
    }
  }, []);

  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("nexus-notes"));
    if (storedNotes && typeof storedNotes === "object") {
      setNotes(storedNotes);
    }
  }, []);

  /* ---------------- SAVE TO LOCAL STORAGE ---------------- */

  useEffect(() => {
    localStorage.setItem("nexus-saved", JSON.stringify(savedTopics));
  }, [savedTopics]);

  useEffect(() => {
    localStorage.setItem("nexus-notes", JSON.stringify(notes));
  }, [notes]);

  /* ---------------- UX FIX ---------------- */
  useEffect(() => {
    setSelectedCategory("all");
  }, [selectedPathId]);

  /* ---------------- LOGIC ---------------- */

  const toggleSave = (topicId) => {
    setSavedTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  };

  const updateNote = (topicId, text) => {
    setNotes((prev) => ({
      ...prev,
      [topicId]: text
    }));
  };

  /* ---------------- DERIVED DATA ---------------- */

  const selectedPath = paths.find(
    (path) => String(path.id) === String(selectedPathId)
  );

  const allTopics = paths.flatMap((path) => path.topics || []);

  const savedTopicObjects = allTopics.filter((topic) =>
    savedTopics.includes(topic.id)
  );

  const filteredTopics =
    selectedCategory === "all"
      ? selectedPath?.topics
      : selectedCategory === "trending"
      ? selectedPath?.topics.filter(
          (topic) => topic.trend === "trending"
        )
      : selectedPath?.topics.filter(
          (topic) => topic.category === selectedCategory
        );

  /* ---------------- UI ---------------- */

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand fw-bold">Nexus</span>
        <span className="text-light">
          Where learning meets relevance
        </span>
      </nav>

      <div className="container mt-5">

        {/* PATH SELECTION */}
        <h3>Choose Your Learning Path</h3>
        <p className="text-muted">
          Select a path to see industry-relevant topics.
        </p>

        <PathSelector
          paths={paths}
          onSelect={setSelectedPathId}
        />

        {/* SAVED TOPICS */}
        {savedTopicObjects.length > 0 && (
          <>
            <h4 className="mt-5">⭐ Saved Topics</h4>
            <TopicList
              topics={savedTopicObjects}
              savedTopics={savedTopics}
              onToggleSave={toggleSave}
              notes={notes}
              onUpdateNote={updateNote}
            />
          </>
        )}

        {/* SELECTED PATH TOPICS */}
        {selectedPath && (
          <>
            <h4 className="mt-5">
              {selectedPath.name} – Topics
            </h4>

            {/* CATEGORY + TREND FILTER */}
            <div className="btn-group mt-3 mb-2">
              {["all", "must", "awareness", "revisit", "trending"].map(
                (cat) => (
                  <button
                    key={cat}
                    className={`btn btn-sm ${
                      selectedCategory === cat
                        ? cat === "trending"
                          ? "btn-danger"
                          : "btn-primary"
                        : cat === "trending"
                        ? "btn-outline-danger"
                        : "btn-outline-primary"
                    }`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat === "all"
                      ? "All"
                      : cat === "trending"
                      ? "🔥 Trending"
                      : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                )
              )}
            </div>

            <TopicList
              topics={filteredTopics}
              savedTopics={savedTopics}
              onToggleSave={toggleSave}
              notes={notes}
              onUpdateNote={updateNote}
            />
          </>
        )}
      </div>
    </>
  );
}

export default App;
