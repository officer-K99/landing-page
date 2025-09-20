import type { Route } from "./+types";
import type { PostDataTypes } from "~/constants/types";
import { Link } from "react-router";
import PostCard from "~/components/PostCard";

export const loader = async ({
  request,
}: Route.LoaderArgs): Promise<{ posts: PostDataTypes[] }> => {
  const url = new URL("/posts-meta.json", request.url);

  const fetchedPosts = await fetch(url);
  if (!fetchedPosts.ok) throw Error("faild to fetch posts");

  const posts = await fetchedPosts.json();

  return { posts };
};

const BlogPage = ({ loaderData }: Route.ComponentProps) => {
  const { posts } = loaderData;

  return (
    <div className="max-w-3xl mx-auto mt-10 px-6 py-6 bg-gray-900">
      <h2 className="text-3xl text-white font-bold mb-8">📝 Blog</h2>
      {posts.map((item, index) => {
        return <PostCard post={item} key={index} />;
      })}
    </div>
  );
};

export default BlogPage;
