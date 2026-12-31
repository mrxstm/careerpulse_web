
type Props = { title: string; subtitle: React.ReactNode };

export default function AuthHeader({ title, subtitle }: Props) {
  return (
    <div className="mt-1 text-center">
      <h1 className="font-heading text-sm font-bold tracking-tight">
        {title}
      </h1>

      <p className="mx-auto mt-1.5 max-w-sm text-[12px] leading-4 text-muted">
        {subtitle}
      </p>
    </div>
  );
}
