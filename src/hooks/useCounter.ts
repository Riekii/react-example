import { useEffect, useState } from 'react'

export function useCounter(initialValue = 0) {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    document.title = `Contador custom hook: ${value}`
  }, [value])

  return {
    value,
    inc: () => setValue((prev) => prev + 1),
    reset: () => setValue(initialValue),
  }
}
