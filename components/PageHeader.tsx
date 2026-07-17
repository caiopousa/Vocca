export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <h1 className="text-xl font-semibold text-text mb-1">{title}</h1>
      <p className="text-xs text-text-dim leading-relaxed">{subtitle}</p>
    </div>
  );
}
