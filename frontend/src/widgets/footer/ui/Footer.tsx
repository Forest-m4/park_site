export function Footer() {
  return (
    <footer className="mt-auto border-t border-park-100 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-6 text-sm text-slate-500 md:px-8">
        © {new Date().getFullYear()} Городской парк
      </div>
    </footer>
  );
}
