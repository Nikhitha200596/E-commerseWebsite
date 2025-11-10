import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // Debounce typing
  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.trim().length > 0) fetchResults(query);
      else setResults([]);
    }, 400);
    return () => clearTimeout(delay);
  }, [query]);

  // Fetch search results
  const fetchResults = async (searchText) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/products?q=${encodeURIComponent(searchText)}`
      );
      const data = await res.json();
      setResults(data.slice(0, 8));
      setShowDropdown(true);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  // Detect click outside → close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (id) => {
    setQuery("");
    setShowDropdown(false);
    navigate(`/product/${id}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowDropdown(false);
    navigate(`/shop?q=${query}`);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="flex items-center bg-white dark:bg-gray-800 rounded-full shadow-md px-4 py-2"
      >
        <Search className="text-gray-400 mr-2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setShowDropdown(true)}
          placeholder="Search for shoes, mobiles, or fashion..."
          className="flex-1 bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none"
        />
      </form>

      {showDropdown && results.length > 0 && (
        <ul className="absolute z-50 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg mt-2 w-full max-h-80 overflow-y-auto shadow-lg animate-fade-in">
          {results.map((item) => (
            <li
              key={item._id}
              className="flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
              onClick={() => handleSelect(item._id)}
            >
              <img
                src={item.images?.[0]}
                alt={item.name}
                className="w-12 h-12 rounded-md object-cover"
              />
              <div className="flex flex-col">
                <span className="font-medium text-gray-800 dark:text-gray-100 truncate">
                  {item.name}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  ₹{item.price?.toLocaleString("en-IN")}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
