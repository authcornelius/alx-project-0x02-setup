import { useEffect, useState } from "react"
import UserCard from "@/components/common/UserCard"

export default function UsersPage() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
  }, [])

  return (
    <div className="p-6 grid gap-4">
      {users.map((user: any) => (
        <UserCard key={user.id} name={user.name} email={user.email} address={user.address} />
      ))}
    </div>
  )
}
