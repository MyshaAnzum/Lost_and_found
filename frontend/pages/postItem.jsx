import { useState } from "react";

const API_URL = "http://localhost:5000/api/items";

export default function PostItem() {
  const [form, setForm] = useState({
    type: "Lost",
    title: "",
    description: "",
    category: "",
    location: "",
    itemDate: "",
    hiddenDetail: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to post item");
      }

      setMessage("Item posted successfully!");

      setForm({
        type: "Lost",
        title: "",
        description: "",
        category: "",
        location: "",
        itemDate: "",
        hiddenDetail: ""
      });

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "30px auto" }}>
      <h2>Post Lost or Found Item</h2>

      <form onSubmit={handleSubmit}>

        <label>Item Type</label>
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
        >
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>

        <br /><br />

        <label>Title</label>
        <input
          name="title"
          placeholder="Enter item title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <br /><br />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Describe the item"
          value={form.description}
          onChange={handleChange}
          required
        />

        <br /><br />

        <label>Category</label>
        <input
          name="category"
          placeholder="Books, Electronics, Accessories"
          value={form.category}
          onChange={handleChange}
          required
        />

        <br /><br />

        <label>Location</label>
        <input
          name="location"
          placeholder="Where was it lost or found?"
          value={form.location}
          onChange={handleChange}
          required
        />

        <br /><br />

        <label>Item Date</label>
        <input
          type="date"
          name="itemDate"
          max={new Date().toISOString().split("T")[0]}
          value={form.itemDate}
          onChange={handleChange}
          required
        />

        <br /><br />

        {form.type === "Found" && (
          <>
            <label>Hidden Detail</label>
            <textarea
              name="hiddenDetail"
              placeholder="Enter a private identifying detail"
              value={form.hiddenDetail}
              onChange={handleChange}
              required
            />
            <br /><br />
          </>
        )}

        <button type="submit">
          Submit Item
        </button>

      </form>

      {message && <p>{message}</p>}
    </div>
  );
}