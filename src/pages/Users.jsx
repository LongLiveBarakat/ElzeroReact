import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((Response) => Response.json())
      .then((data) => setUsers(data.users));
  }, []);

  return (
    <>
      <h1>Users</h1>
      <div>
        {users.map((user) => (
          <div key={user.id}>
            <h2>{user.firstName}</h2>
            <p>Age: {user.age}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Users;
