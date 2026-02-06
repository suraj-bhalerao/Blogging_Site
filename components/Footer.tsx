export function Footer() {
  return (
    <footer className="w-full border-t py-6 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row px-4 md:px-8">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          Built by <span className="font-medium underline underline-offset-4">Antigravity</span>. Distributed via Global CDN.
        </p>
        <div className="flex items-center space-x-1">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} AstroBlog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
