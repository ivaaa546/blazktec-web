export default function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12 text-center">
      <h2 className="mb-4 text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h2>
      {subtitle && (
        <p className="mx-auto max-w-2xl text-lg text-muted sm:text-xl">{subtitle}</p>
      )}
    </div>
  );
}
