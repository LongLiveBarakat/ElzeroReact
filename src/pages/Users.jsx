import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((Response) => Response.json())
      .then((data) => {
        setUsers(data.users); // the data is being set to the users state variable
        setIsLoading(false); // set isLoading to false after data is fetched to hide the loading message
      });
  }, []);

  return (
    <>
      <h1>Users</h1>
      {isLoading && <p>Data is Loading...</p>}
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
