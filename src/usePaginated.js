import { useCallback, useEffect, useRef, useState } from 'react'

const initialState = { items: [], cursor: null, hasMore: true, loading: false, loaded: false, error: null, meta: {} }

// Loads a cursor-paginated list one page at a time.
// `fetchPage(cursor)` resolves to { items, nextCursor, ...meta }; cursor is null for
// the first page. Extra fields on the first page (e.g. a total count) end up in `meta`.
// Changing `key` discards what was loaded and starts again from the first page.
export default function usePaginated(fetchPage, key) {
  const [state, setState] = useState(initialState)
  const stateRef = useRef(state)
  stateRef.current = state
  const fetchRef = useRef(fetchPage)
  fetchRef.current = fetchPage
  // Bumped on reset so responses for a previous key are ignored.
  const generation = useRef(0)

  const loadMore = useCallback(() => {
    const current = stateRef.current
    if (current.loading || !current.hasMore) return
    const gen = generation.current
    stateRef.current = { ...current, loading: true, error: null }
    setState((prev) => ({ ...prev, loading: true, error: null }))

    fetchRef.current(current.cursor).then(
      ({ items, nextCursor, ...meta }) => {
        if (gen !== generation.current) return
        setState((prev) => ({
          items: prev.items.concat(items),
          cursor: nextCursor,
          hasMore: Boolean(nextCursor),
          loading: false,
          loaded: true,
          error: null,
          meta: prev.cursor === null ? meta : prev.meta,
        }))
      },
      (error) => {
        if (gen !== generation.current) return
        setState((prev) => ({ ...prev, loading: false, loaded: true, error: error || new Error('Failed to load') }))
      }
    )
  }, [])

  const reset = useCallback(() => {
    generation.current += 1
    stateRef.current = initialState
    setState(initialState)
    loadMore()
  }, [loadMore])

  useEffect(reset, [key, reset])

  return { ...state, loadMore, reset }
}

// Props for PhotosContainer from a usePaginated result.
export const pageProps = (page) => ({
  photos: page.items,
  loaded: page.loaded,
  hasMore: page.hasMore,
  loadingMore: page.loading,
  loadError: page.error,
  onLoadMore: page.loadMore,
})
