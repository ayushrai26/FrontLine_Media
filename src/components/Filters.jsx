import React, { useMemo } from 'react'

 function Filters({ items, filters, setFilters }){

const industries = useMemo(()=>[...new Set(items.map(c=>c.industry))].filter(Boolean),[items])
const locations = useMemo(()=>[...new Set(items.map(c=>c.location))].filter(Boolean),[items])


return (
<div className="flex flex-col md:flex-row gap-3 md:items-end md:justify-between mb-4">
<div className="flex gap-2 flex-wrap">
<div>
<label className="block text-sm mb-1">Search</label>
<input value={filters.searchQuery} onChange={e=>setFilters(f=>({...f, searchQuery:e.target.value, page:1}))}
placeholder="Search by name, tag or description"
className="border rounded px-2 py-1 w-64" />
</div>


<div>
<label className="block text-sm mb-1">Industry</label>
<select value={filters.industry || ''} onChange={e=>setFilters(f=>({...f, industry:e.target.value || null, page:1}))}
className="border rounded px-2 py-1">
<option value="">All</option>
{industries.map(ind=> <option key={ind} value={ind}>{ind}</option>)}
</select>
</div>


<div>
<label className="block text-sm mb-1">Location</label>
<select value={filters.location || ''} onChange={e=>setFilters(f=>({...f, location:e.target.value || null, page:1}))}
className="border rounded px-2 py-1">
<option value="">All</option>
{locations.map(loc=> <option key={loc} value={loc}>{loc}</option>)}
</select>
</div>


<div>
<label className="block text-sm mb-1">Sort</label>
<select value={filters.sort} onChange={e=>setFilters(f=>({...f, sort:e.target.value}))} className="border rounded px-2 py-1">
<option value="name_asc">Name ↑</option>
<option value="name_desc">Name ↓</option>
<option value="employees_desc">Employees ↓</option>
<option value="employees_asc">Employees ↑</option>
</select>
</div>
</div>


<div className="flex gap-2">
<button onClick={()=>setFilters({searchQuery:'', industry:null, location:null, sort:'name_asc', page:1})}
className="px-3 py-1 border rounded">Reset</button>
</div>
</div>
)
}

export default Filters