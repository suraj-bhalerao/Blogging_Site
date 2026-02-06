import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug } from '@/lib/posts';
import { formatDate } from 'date-fns';
import { ArrowLeft, Clock, Tag } from 'lucide-react';
import Link from 'next/link';

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: ['Antigravity'],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  let post;
  
  try {
    post = await getPostBySlug(slug);
  } catch (e) {
    notFound();
  }

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto space-y-10">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to all posts
      </Link>

      <div className="space-y-4">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <time dateTime={post.date}>
            {formatDate(new Date(post.date), 'MMMM d, yyyy')}
          </time>
          <span>•</span>
          <div className="flex items-center space-x-2">
            <Tag className="h-4 w-4" />
            <div className="flex gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="hover:underline cursor-pointer">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          {post.title}
        </h1>
        <p className="text-xl text-muted-foreground italic">
          {post.description}
        </p>
      </div>

      <div className="prose dark:prose-invert prose-slate max-w-none">
        <div dangerouslySetInnerHTML={{ __html: post.contentHtml || '' }} />
      </div>

      <div className="border-t pt-10 mt-20">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <p className="text-sm text-muted-foreground">
            Thanks for reading! If you enjoyed this post, please share it.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
          >
            Explore More Posts
          </Link>
        </div>
      </div>
    </article>
  );
}
