import { useEffect, useState } from 'react'


export default function useFetch(apiFn) {
const [data, setData] = useState([])
const [loading, setLoading] = useState(true)


useEffect(() => {
let mounted = true
setLoading(true)
apiFn().then(res => {
if (mounted) {
setData(res)
setLoading(false)
}
}).catch(() => {
if (mounted) setLoading(false)
})
return () => { mounted = false }
}, [apiFn])


return { data, loading, setData }
}