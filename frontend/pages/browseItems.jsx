import { useEffect, useState } from "react";
import ItemCard from "../Components/itemCard";

const API_URL = "http://localhost:5000/api/items";

export default function BrowseItems() {
  const [items, setItems] = useState([]);

  const [keyword, setKeyword] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchItems();
  }, [keyword, type, category, page]);

  const fetchItems = async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        keyword,
        type,
        category,
        page
      });

      const response = await fetch(
        `${API_URL}?${params.toString()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load items");
      }

      setItems(data.items);
      setTotalPages(data.totalPages || 1);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Lost and Found Items</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by keyword..."
        value={keyword}
        onChange={(e) => {
          setKeyword(e.target.value);
          setPage(1);
        }}
      />

      {/* Type Filter */}
      <select
        value={type}
        onChange={(e) => {
          setType(e.target.value);
          setPage(1);
        }}
      >
        <option value="">All Types</option>
        <option value="Lost">Lost</option>
        <option value="Found">Found</option>
      </select>

      {/* Category Filter */}
      <select
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
          setPage(1);
        }}
      >
        <option value="">All Categories</option>
        <option value="Books">Books</option>
        <option value="Electronics">Electronics</option>
        <option value="Accessories">Accessories</option>
        <option value="Documents">Documents</option>
      </select>

      <hr />

      {loading && <p>Loading items...</p>}

      {error && <p>{error}</p>}

      {!loading && items.length === 0 && (
        <p>No items found.</p>
      )}

      <div>
        {items.map((item) => (
          <ItemCard key={item._id} item={item} />
        ))}
      </div>

      {/* Pagination */}
      <div style={{ marginTop: "20px" }}>

        <button
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span style={{ margin: "10px" }}>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page >= totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

      </div>

    </div>
  );
}