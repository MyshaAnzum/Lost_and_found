export default function ItemCard({ item }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "15px",
      margin: "12px",
      background: "white"
    }}>

      <h3>{item.title}</h3>

      <p>
        <strong>Type:</strong> {item.type}
      </p>

      <p>
        <strong>Description:</strong> {item.description}
      </p>

      <p>
        <strong>Category:</strong> {item.category}
      </p>

      <p>
        <strong>Location:</strong> {item.location}
      </p>

      <p>
        <strong>Date:</strong>{" "}
        {new Date(item.itemDate).toLocaleDateString()}
      </p>

      <p>
        <strong>Status:</strong> {item.status}
      </p>

      <p>
        <strong>Posted By:</strong>{" "}
        {item.postedBy?.name || "User"}
      </p>

    </div>
  );
}