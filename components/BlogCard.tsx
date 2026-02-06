import Link from 'next/link';
import { PostData } from '@/lib/posts';
import { formatDate } from 'date-fns';

interface BlogCardProps {
  post: PostData;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group relative flex flex-col space-y-2 rounded-lg border p-6 transition-all hover:shadow-lg dark:hover:shadow-primary/5">
      <div className="flex flex-col space-y-1">
        <p className="text-sm text-muted-foreground">
          {formatDate(new Date(post.date), 'MMMM d, yyyy')}
        </p>
        <h2 className="text-2xl font-bold transition-colors group-hover:text-primary">
          <Link href={`/blog/${post.slug}`}>
            <span className="absolute inset-0" />
            {post.title}
          </Link>
        </h2>
      </div>
      <p className="text-muted-foreground line-clamp-2">
        {post.description}
      </p>
      <div className="flex flex-wrap gap-2 pt-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
