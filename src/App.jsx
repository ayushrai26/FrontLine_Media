import React, { useMemo, useState } from 'react'
import Filters from './components/Filters'
import CompanyTable from './components/CompanyTables'
import Pagination from './components/Pagination'
import { useCompanies } from './Context/CompaniesContext'


 function App(){
const { companies, loading, error } = useCompanies()


const [filters, setFilters] = useState({ searchQuery:'', industry:null, location:null, sort:'name_asc', page:1 })
const perPage = 9



const filtered = useMemo(()=>{
let list = companies.slice()
const query = (filters.searchQuery || '').trim().toLowerCase()
if(query){
list = list.filter(c => (c.name||'').toLowerCase().includes(query) || (c.description||'').toLowerCase().includes(query) || (c.tags||[]).join(' ').toLowerCase().includes(query))
}
if(filters.industry) list = list.filter(c=>c.industry === filters.industry)
if(filters.location) list = list.filter(c=>c.location === filters.location)



if(filters.sort === 'name_asc') list.sort((a,b)=> (a.name||'').localeCompare(b.name||''))
if(filters.sort === 'name_desc') list.sort((a,b)=> (b.name||'').localeCompare(a.name||''))
if(filters.sort === 'employees_desc') list.sort((a,b)=> (b.employees||0) - (a.employees||0))
if(filters.sort === 'employees_asc') list.sort((a,b)=> (a.employees||0) - (b.employees||0))


return list
}, [companies, filters])


const total = filtered.length
const totalPages = Math.max(1, Math.ceil(total / perPage))
const page = Math.min(filters.page, totalPages)
const paginated = filtered.slice((page-1)*perPage, page*perPage)


const setPage = (p) => setFilters(f=>({...f, page: Math.max(1, Math.min(totalPages, p))}))


return (
<div className="min-h-screen bg-gray-50 p-6">
<div className="max-w-6xl mx-auto">
<header className="mb-6">
<h1 className="text-2xl font-bold">Companies Directory</h1>
</header>


<main className="bg-transparent">
<Filters items={companies} filters={filters} setFilters={setFilters} />


{loading && <div className="py-8 text-center">Loading companies…</div>}
{error && <div className="py-8 text-center text-red-600">Error: {error}</div>}


{!loading && !error && (
<>
<CompanyTable companies={paginated} />
<Pagination page={page} perPage={perPage} total={total} onChange={setPage} />
</>
)}
</main>


</div>
</div>
)
}

export default App