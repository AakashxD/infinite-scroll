import { useCallback, useEffect, useRef, useState, type UIEvent } from 'react'
import './App.css'

const PAGE_LIMIT = 10

function App() {
  const [list, setList] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const pageNo = useRef(1)
  const loadingRef = useRef(false)

  const fetchListApi = useCallback(async () => {
    if (loadingRef.current) return
    loadingRef.current = true
    setLoading(true)

    try {
      await new Promise<void>((resolve) => {
        setTimeout(() => resolve(), 2000)
      })

      const offset = (pageNo.current - 1) * PAGE_LIMIT
      const newList: string[] = []

      for (let i = offset; i < offset + PAGE_LIMIT; i++) {
        newList.push(`Item ${i + 1}`)
      }

      setList((prevList) => [...prevList, ...newList])
      pageNo.current += 1
    } finally {
      loadingRef.current = false
      setLoading(false)
    }
  }, [])

  // on mount
  useEffect(()=>{
    void fetchListApi()
  },[fetchListApi])

  const handleScroll = useCallback(
    (e: UIEvent<HTMLDivElement>) => {
      const el = e.currentTarget
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 10) {
        void fetchListApi()
      }
    },
    [fetchListApi],
  )

  return (
    <div className='list-container' onScroll={handleScroll} aria-busy={loading}>
      {list.length > 0 ? (
        list.map((item) => (
          <div className='list-item' key={item}>
            {item}
          </div>
        ))
      ) : (
        <div>{loading ? 'Loading...' : 'No data'}</div>
      )}
      {loading && list.length > 0 && <div>Loading...</div>}
    </div>
  )
}

export default App
