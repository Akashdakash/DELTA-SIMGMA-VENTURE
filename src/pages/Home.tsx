import { useEffect, useState } from "react";
import { createUser, deleteUser, getUsers, updateUser } from "../api/userApi";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import { User } from "../models/User";

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = async (data: User) => {
    selectedUser
      ? await updateUser(selectedUser.id!, data)
      : await createUser(data);

    setSelectedUser(null);
    loadUsers();
  };

  return (
    <>
      <UserForm onSubmit={handleSubmit} selectedUser={selectedUser} />
      <UserList
        users={users}
        onEdit={setSelectedUser}
        onDelete={async id => {
          await deleteUser(id);
          loadUsers();
        }}
      />
    </>
  );
}
