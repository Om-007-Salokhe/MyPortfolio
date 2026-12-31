import { useEffect, useState } from 'react'

export interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  updated_at: string
  fork: boolean
}

interface GitHubState {
  repos: GitHubRepo[]
  loading: boolean
  error: string | null
}

export function useGitHubRepos(username: string): GitHubState {
  const [state, setState] = useState<GitHubState>({
    repos: [],
    loading: true,
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=8`,
          {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          }
        )
        if (!res.ok) {
          throw new Error(`GitHub API responded with ${res.status}`)
        }
        const data = (await res.json()) as GitHubRepo[]
        if (!active) return
        const filtered = data.filter((r) => !r.fork).slice(0, 6)
        setState({ repos: filtered, loading: false, error: null })
      } catch (err) {
        if (!active || controller.signal.aborted) return
        setState({
          repos: [],
          loading: false,
          error: err instanceof Error ? err.message : 'Unable to load public repositories right now.',
        })
      }
    }

    load()
    return () => {
      active = false
      controller.abort()
    }
  }, [username])

  return state
}
