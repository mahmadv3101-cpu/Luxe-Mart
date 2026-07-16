'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { blogPosts } from '@/data/products';
import { formatDate } from '@/lib/utils';

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-32 pb-20 text-center">
        <Container>
          <h1 className="text-2xl font-medium">Post not found</h1>
          <Link href="/blog"><Button className="mt-6">Back to Journal</Button></Link>
        </Container>
      </div>
    );
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'The Journal', href: '/blog' }, { label: post.title }]} />
        <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mt-4"><ArrowLeft className="h-4 w-4" /> Back to Journal</Link>

        <article className="max-w-3xl mx-auto mt-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-medium uppercase tracking-widest text-accent">{post.category}</span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light mt-4 leading-tight">{post.title}</h1>
            <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><User className="h-4 w-4" /> {post.author.name}</span>
              <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {formatDate(post.publishedAt)}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {post.readingTime} min read</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="relative aspect-[16/9] rounded-2xl overflow-hidden mt-8">
            <Image src={post.coverImage} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-8">
            <div className="prose prose-lg dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
            <div className="flex flex-wrap gap-2 mt-8">
              {post.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-muted text-xs font-medium">#{tag}</span>
              ))}
            </div>
          </motion.div>

          {/* Author Bio */}
          <div className="mt-12 p-6 rounded-2xl bg-muted/50 border border-border flex items-start gap-4">
            <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 bg-muted">
              {post.author.avatar ? <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" sizes="56px" /> : <div className="flex items-center justify-center h-full text-lg font-medium">{post.author.name[0]}</div>}
            </div>
            <div>
              <p className="font-medium">{post.author.name}</p>
              {post.author.bio && <p className="text-sm text-muted-foreground mt-1">{post.author.bio}</p>}
            </div>
          </div>
        </article>

        {/* Related */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-border">
            <h2 className="text-2xl font-light mb-6">Related Articles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedPosts.map((rp) => (
                <Link key={rp._id} href={`/blog/${rp.slug}`} className="group">
                  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-muted">
                    <Image src={rp.coverImage} alt={rp.title} fill className="object-cover transition-all duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
                  </div>
                  <div className="mt-4">
                    <span className="text-[10px] font-medium uppercase tracking-widest text-accent">{rp.category}</span>
                    <h3 className="text-lg font-medium mt-1 group-hover:text-accent transition-colors">{rp.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
