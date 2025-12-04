export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-50">
      {children}
    </div>
  );
}

