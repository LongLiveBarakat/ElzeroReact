import { useState } from "react";

function NamePreview() {
  const [name, setName] = useState("");

  return (
    <div>
      <label htmlFor="user-name">Username</label>
      <input
        type="text"
        id="user-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello, {name}</p>
      <button type="button" onClick={() => setName("")}>
        Clear
      </button>
    </div>
  );
}

export default NamePreview;
