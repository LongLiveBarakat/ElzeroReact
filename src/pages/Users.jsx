import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://fooapi.com/api/users")
      .then((res) => {
        // console.log(res);

        // If Response Is Not Ok
        // eslint-disable-next-line no-constant-condition
        if (!res.ok) {
          // Create Error Object
          throw new Error("Failed To Load Users");
        }

        return res.json();
      })

      .then((data) => setUsers(data.data))

      .catch((problem) => {
        console.log(problem);
        console.log(typeof problem);
        console.log(problem.message);

        setError(problem.message);
      })

      .finally(() => setIsLoading(false));
  }, []);

  return (
    <>
      <h1>Users</h1>

      {isLoading && <p>Users Is Loading ...</p>}

      {error && <p>Error: {error}</p>}

      <div>
        {users.map((user) => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>Age: {user.age}</p>
            <p>Gender: {user.gender}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Users;
