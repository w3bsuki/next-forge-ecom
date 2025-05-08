import { env } from '@/env';
import { blog } from '@repo/cms';
import { Feed } from '@repo/cms/components/feed';
import { Button } from '@repo/design-system/components/ui/button';
import type { Dictionary } from '@repo/internationalization';
import { MoveRight, PhoneCall, Sparkles } from 'lucide-react';
import Link from 'next/link';

type HeroProps = {
  dictionary: Dictionary;
};

export const Hero = async ({ dictionary }: HeroProps) => (
  <div className="w-full bg-gradient-to-b from-background to-muted/20">
    <div className="container mx-auto">
      <div className="flex flex-col items-center justify-center gap-8 py-24 lg:py-40">
        <div>
          <Feed queries={[blog.latestPostQuery]}>
            {/* biome-ignore lint/suspicious/useAwait: "Server Actions must be async" */}
            {async ([data]) => {
              'use server';

              return (
                <Button variant="secondary" size="sm" className="gap-4 animate-pulse" asChild>
                  <Link href={`/blog/${data.blog.posts.item?._slug}`}>
                    {dictionary.web.home.hero.announcement}{' '}
                    <MoveRight className="h-4 w-4" />
                  </Link>
                </Button>
              );
            }}
          </Feed>
        </div>
        <div className="flex flex-col gap-6">
          <h1 className="max-w-3xl text-center font-bold text-5xl tracking-tighter md:text-7xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent animate-in slide-in-from-bottom-5 duration-700">
            {dictionary.web.home.meta.title}
          </h1>
          <p className="max-w-2xl text-center text-lg text-muted-foreground leading-relaxed tracking-tight md:text-xl animate-in slide-in-from-bottom-3 duration-500">
            <span className="bg-accent/30 px-1 rounded">
              {dictionary.web.home.meta.description}
            </span>
          </p>
        </div>
        <div className="flex flex-row gap-4 mt-4 animate-in slide-in-from-bottom duration-300">
          <Button size="lg" className="gap-4" variant="outline" asChild>
            <Link href="/contact">
              Get in touch <PhoneCall className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" className="gap-4 bg-primary hover:bg-primary/90" asChild>
            <Link href={env.NEXT_PUBLIC_APP_URL}>
              Sign up <Sparkles className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  </div>
);
