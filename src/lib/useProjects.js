import { useEffect, useState } from 'react'
import { featuredProject, projects as local } from './projects'

const showcaseCopy = new Map(local.filter(project => project.showcase).map(({ slug, title, result }) => [slug, { title, result }]))
export function useProjects() {
  const [remote, setRemote] = useState([])
  useEffect(() => {
    const c = new AbortController()
    fetch('/api/cms?a=work', { signal: c.signal })
      .then(r => (r.ok ? r.json() : { projects: [] }))
      .then(d => setRemote(Array.isArray(d.projects) ? d.projects : []))
      .catch(() => {})
    return () => c.abort()
  }, [])
  const otherRemote = remote.filter(p => p.slug !== featuredProject.slug)
    .map(p => showcaseCopy.has(p.slug) ? { ...p, ...showcaseCopy.get(p.slug) } : p)
  const remoteSlugs = new Set(otherRemote.map(p => p.slug))
  const otherLocal = local.filter(p => p.slug !== featuredProject.slug && !remoteSlugs.has(p.slug))
  return { projects: [featuredProject, ...otherRemote, ...otherLocal] }
}
