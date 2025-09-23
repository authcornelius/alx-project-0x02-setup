// pages/users.tsx
import { GetStaticProps } from "next";
import UserCard from "@/components/common/UserCard";
import { User } from "@/interfaces";

type UsersPageProps = {
  users: User[];
};

export default function UsersPage({ users }: UsersPageProps) {
  return (
    <div className="p-6 grid gap-4">
      {users.map((user) => (
        <UserCard
          key={user.id}
          name={user.name}
          email={user.email}
          address={user.address}
        />
      ))}
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users?_limit=5");
  const users: User[] = await res.json();

  return {
    props: { users },
  };
};
