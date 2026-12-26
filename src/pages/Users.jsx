import users from "../data/users";

function Users() {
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
