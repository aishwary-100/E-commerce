export default function QuantitySelector({ value, onChange, max = 10 }) {
  return (
    <select value={value} onChange={e => onChange(Number(e.target.value))} className="border p-2 rounded">
      {Array.from({ length: max }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n}</option>)}
    </select>
  )
}
