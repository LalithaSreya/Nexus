function PathSelector({ paths, onSelect }) {
  return (
    <div className="d-flex gap-3 flex-wrap">
      {paths.map((path) => (
        <button
          key={path.id}
          className="btn btn-outline-primary"
          onClick={() => onSelect(path.id)}
        >
          {path.name}
        </button>
      ))}
    </div>
  );
}

export default PathSelector;
