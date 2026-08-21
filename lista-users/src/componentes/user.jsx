function User({ user }) {
  return (
    <div>
      <h2>{user.firstName} {user.lastName}</h2>
      <p>{user.age} anos | {user.gender}</p>
    </div>
  );
}

export default User;