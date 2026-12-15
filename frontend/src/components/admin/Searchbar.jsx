import "./Searchbar.css";

function Searchbar({ value, onChange, placeholder = "Buscar..." }) {
  return (
    <div className="admin-searchbar">
      <i className="bi bi-search"></i>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}

export default Searchbar;
