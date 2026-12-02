export default function Navbar({
  items,
  season,
}: {
  items: { label: string; href: string }[];
  season: string;
}) {
  return (
    <header className="sticky top-0 z-20 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-xl dark:border-neutral-800 dark:bg-black/95">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-3">
        <div className="flex shrink-0 items-center gap-3">
          <a href={import.meta.env.BASE_URL} className="font-semibold">WrightEagle.AI</a>
          <span className="border-l border-neutral-300 pl-3 text-sm text-secondary dark:border-neutral-700">{season}</span>
        </div>
        <nav aria-label="Main navigation" className="min-w-0 basis-full overflow-x-auto pb-1 xl:flex-1 xl:basis-0">
          <ul className="flex w-max min-w-full gap-5 text-sm xl:justify-end">
            {items.map((item) => (
              <li key={item.href} className="shrink-0">
                <a href={item.href} className="hover:text-ustc hover:underline underline-offset-4">{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
