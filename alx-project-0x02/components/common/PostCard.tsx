import { type PostProps } from "@/interfaces"

export default function PostCard({ title, body, userId }: PostProps) {
  return (
    <div className="border rounded p-4 shadow">
      <h3 className="font-bold">{title}</h3>
      <p>{body}</p>
      <small>User ID: {userId}</small>
    </div>
  )
}
