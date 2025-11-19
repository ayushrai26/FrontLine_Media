import React from 'react'


 function CompanyTable({ companies }){
if(!companies.length) return <div className="py-8 text-center text-gray-500">No companies found</div>


return (
<div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
{companies.map(c=> (
<div key={c.id} className="p-4 rounded-lg shadow bg-white">
<div className="flex items-start gap-3">
<div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl font-bold">{(c.name||'?')[0]}</div>
<div className="flex-1">
<div className="font-semibold text-lg">{c.name}</div>
<div className="text-sm text-gray-500">{c.industry} • {c.location}</div>
</div>
<div className="text-sm text-right text-gray-600">
<div>{c.employees ? c.employees + ' emp' : '—'}</div>
<div className="text-xs text-gray-400">Founded {c.founded || '—'}</div>
</div>
</div>


<p className="mt-3 text-sm text-gray-600">{c.description}</p>


<div className="mt-3 flex flex-wrap gap-2">
{(c.tags||[]).slice(0,4).map(t=> <span key={t} className="text-xs px-2 py-1 border rounded-full">{t}</span>)}
</div>
</div>
))}
</div>
)
}

export default CompanyTable