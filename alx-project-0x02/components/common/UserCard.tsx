import { type UserProps } from "@/interfaces"

export default function UserCard({ name, email, address }: UserProps) {
  return (
    <div className="border rounded p-4 shadow">
      <h3 className="font-bold">{name}</h3>
      <p>{email}</p>
      <small>{address.street}, {address.city}</small>
      <small></small>
    </div>
  )
}
