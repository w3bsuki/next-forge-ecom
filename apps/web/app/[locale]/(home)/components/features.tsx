import type { Dictionary } from '@repo/internationalization';
import { Database, Layers, Shield, Zap } from 'lucide-react';

type FeaturesProps = {
  dictionary: Dictionary;
};

export const Features = ({ dictionary }: FeaturesProps) => (
  <div className="w-full py-24 lg:py-40 bg-muted/30">
    <div className="container mx-auto">
      <div className="flex flex-col gap-16">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex flex-col gap-3">
            <p className="text-sm text-primary font-medium uppercase tracking-wider">
              {dictionary.web.home.features.title}
            </p>
            <h2 className="max-w-xl text-center font-bold text-3xl tracking-tighter md:text-5xl">
              {dictionary.web.home.features.description}
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex aspect-square h-full flex-col justify-between rounded-lg border border-border/50 bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30 lg:col-span-2 lg:aspect-auto">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-medium tracking-tight">
                {dictionary.web.home.features.items[0].title}
              </h3>
              <p className="max-w-xs text-base text-muted-foreground">
                {dictionary.web.home.features.items[0].description}
              </p>
            </div>
          </div>
          <div className="flex aspect-square flex-col justify-between rounded-lg border border-border/50 bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-medium tracking-tight">
                {dictionary.web.home.features.items[1].title}
              </h3>
              <p className="max-w-xs text-base text-muted-foreground">
                {dictionary.web.home.features.items[1].description}
              </p>
            </div>
          </div>

          <div className="flex aspect-square flex-col justify-between rounded-lg border border-border/50 bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Database className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-medium tracking-tight">
                {dictionary.web.home.features.items[2].title}
              </h3>
              <p className="max-w-xs text-base text-muted-foreground">
                {dictionary.web.home.features.items[2].description}
              </p>
            </div>
          </div>
          <div className="flex aspect-square h-full flex-col justify-between rounded-lg border border-border/50 bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30 lg:col-span-2 lg:aspect-auto">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Layers className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-medium tracking-tight">
                {dictionary.web.home.features.items[3].title}
              </h3>
              <p className="max-w-xs text-base text-muted-foreground">
                {dictionary.web.home.features.items[3].description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
