export default function Navbar({ items }: { items: string[] }) {
  return (
    <header className="hidden lg:grid p-6 grid-cols-[1fr_auto_1fr] sticky top-0 backdrop-blur-xl backdrop-saturate-180 bg-white/80 dark:bg-black/50 z-10 w-full">
      <div className="mr-4">
        <a href={import.meta.env.BASE_URL}>WrightEagle.AI</a>
      </div>
      <nav className="col-2">
        <ul className="flex gap-4 justify-center">
          {items.map((v) => (
            <li key={`nav-${v}`} className="w-fit">
              <a href={`#${v.toLocaleLowerCase()}`}>{v}</a>
            </li>
          ))}
        </ul>
      </nav>
      </header>
  );
}
