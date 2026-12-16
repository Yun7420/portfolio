export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="max-w-[66ch] space-y-4 text-[16px] leading-[1.9] text-fg/85">
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  )
}
