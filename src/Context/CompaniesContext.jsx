import React, { createContext, useContext, useState, useEffect } from 'react'


const CompaniesContext = createContext()


export const CompaniesProvider = ({ children }) => {
const [companies, setCompanies] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


useEffect(() => {
let cancelled = false
async function fetchCompanies(){
try{
setLoading(true)
const res = await fetch('/companies.json')
if(!res.ok) throw new Error('Failed to load companies')
const data = await res.json()
if(!cancelled){
setCompanies(data)
setLoading(false)
}
}catch(err){
if(!cancelled){
setError(err.message)
setLoading(false)
}
}
}
fetchCompanies()
return () => { cancelled = true }
}, [])


return (
<CompaniesContext.Provider value={{ companies, setCompanies, loading, error }}>
{children}
</CompaniesContext.Provider>
)
}
export const useCompanies = () => useContext(CompaniesContext)