import React from 'react'


 function Pagination({ page, perPage, total, onChange }){
const totalPages = Math.max(1, Math.ceil(total / perPage))
return (
<div className="flex items-center justify-between mt-4">
<div className="text-sm text-gray-600">Showing page {page} of {totalPages} — {total} companies</div>
<div className="flex gap-2">
<button onClick={()=>onChange(page-1)} disabled={page<=1} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
<button onClick={()=>onChange(page+1)} disabled={page>=totalPages} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
</div>
</div>
)
}

export default Pagination