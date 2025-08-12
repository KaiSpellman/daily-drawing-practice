import Timer from './Timer';

const categories = ['Portrait', 'Poses', 'Hands', 'StillLife', 'Landscape', 'Random'];

function Sidebar({ selectedCategories, setSelectedCategories, header, description }) {
  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  return (
    <aside className="sidebar">
      {header && <div className="sidebar-header">{header}</div>}
      <div className="category-filter">
        <h3>Categories</h3>
        <form>
          {categories.map((category) => (
            <div key={category} className="checkbox-item">
              <label>
                <input
                  type="checkbox"
                  value={category}
                  checked={selectedCategories.includes(category)}
                  onChange={() => toggleCategory(category)}
                />
                {category}
              </label>
            </div>
          ))}
        </form>
      </div>
      <Timer />
      {description && <div className="sidebar-description">{description}</div>}
    </aside>
  );
}


export default Sidebar;