'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { blogPosts } from '@/data/products';
import { formatDate } from '@/lib/utils';

export default function BlogPage() {
  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'The Journal' }]} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">The Journal</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mt-3 tracking-tight">LUXE MART Stories</h1>
          <p className="text-muted-foreground mt-3 max-w-lg">
            Discover the stories behind the craftsmanship, style insights, and the world of luxury.
          </p>
        </motion.div>

        {/* Featured */}
        {blogPosts.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-12">
            <Link href={`/blog/${blogPosts[0].slug}`} className="group grid md:grid-cols-2 gap-6 md:gap-10 items-center p-6 md:p-0 rounded-2xl md:rounded-none bg-muted/50 md:bg-transparent">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image src={blogPosts[0].coverImage} alt={blogPosts[0].title} fill className="object-cover transition-all duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div>
                <span className="text-xs font-medium uppercase tracking-widest text-accent">{blogPosts[0].category}</span>
                <h2 className="text-2xl md:text-3xl font-light mt-3 group-hover:text-accent transition-colors">{blogPosts[0].title}</h2>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{blogPosts[0].excerpt}</p>
                <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {formatDate(blogPosts[0].publishedAt)}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {blogPosts[0].readingTime} min read</span>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-medium mt-4 group-hover:text-accent transition-colors">
                  Read More <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
          {blogPosts.slice(1).map((post, i) => (
            <motion.div
              key={post._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`} className="group">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
                  <Image src={post.coverImage} alt={post.title} fill className="object-cover transition-all duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                </div>
                <div className="mt-4">
                  <span className="text-[10px] font-medium uppercase tracking-widest text-accent">{post.category}</span>
                  <h3 className="text-lg font-medium mt-1 group-hover:text-accent transition-colors">{post.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {formatDate(post.publishedAt)}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readingTime} min read</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}
