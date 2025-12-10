export default function SectionHeading({
  title,
  subtitle,
  className = '',
  centered = true,
}) {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-secondary-600">
          {subtitle}
        </p>
      )}
    </div>
  );
}
