import { useState, useEffect } from 'react'
import type { Dispatch, SetStateAction } from 'react'
// so it is still there after a refresh. T is the type of the value, for example string.
function useLocalStorage<T>(key: string, initialValue: T): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      // we saved this value ourselves, so we trust it has the type T
      return saved === null ? initialValue : (JSON.parse(saved) as T)
    } catch {
      return initialValue // storage blocked, or the saved text is broken
    }
  })

  // save again every time the value changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // no need
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
