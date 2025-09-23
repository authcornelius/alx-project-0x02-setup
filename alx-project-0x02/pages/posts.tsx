// pages/posts.tsx
import { GetStaticProps } from "next";
import PostCard from "@/components/common/PostCard";
import Header from "@/components/layout/Header";
import { Post } from "@/interfaces";

type PostsPageProps = {
  posts: Post[];
};

export default function PostsPage({ posts }: PostsPageProps) {
  return (
    <div>
      <Header />
      <div className="p-6 grid gap-4">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            title={post.title}
            body={post.body}
            userId={post.userId}
          />
        ))}
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  const posts: Post[] = await res.json();

  return {
    props: { posts },
  };
};
