export default function CategorySelect({ options, value, onChange }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} className="border p-2 rounded">
      <option value="">All Categories</option>
      {options?.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  )
}
