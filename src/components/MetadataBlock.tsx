interface MetadataBlockProps {
  rows: [string, string][]
  className?: string
}

export function MetadataBlock({ rows, className = '' }: MetadataBlockProps) {
  return (
    <div className={`w-full max-w-md ${className}`}>
      {rows.map(([label, value]) => (
        <div className="metadata-row" key={label}>
          <span>{label}</span>
          <span className="value">{value}</span>
        </div>
      ))}
    </div>
  )
}
