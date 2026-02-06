import { getAllPosts } from '@/lib/posts';
import { BlogCard } from '@/components/BlogCard';

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="space-y-12">
      <section className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          Latest Posts
        </h1>
        <p className="text-xl text-muted-foreground max-w-[750px]">
          Insights on architecture, distributed systems, and modern web development.
        </p>
      </section>
      
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>

      {posts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="text-lg text-muted-foreground">No posts found yet.</p>
        </div>
      )}
    </div>
  );
}
