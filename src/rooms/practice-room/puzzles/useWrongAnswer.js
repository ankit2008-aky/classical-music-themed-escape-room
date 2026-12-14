
import { useCallback, useEffect, useState } from 'react'

function useWrongAnswer(resetAttempt) {
  const [isWrong, setIsWrong] = useState(false)

  const handleWrongAnswer = useCallback(() => {
    setIsWrong(true)
    resetAttempt()
  }, [resetAttempt])

  const handleAnimationEnd = useCallback(() => {
    setIsWrong(false)
  }, [])

  useEffect(() => {
    if (!isWrong) return undefined

    const timer = setTimeout(() => {
      setIsWrong(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [isWrong])

  return {
    isWrong,
    handleWrongAnswer,
    handleAnimationEnd,
  }
}

export default useWrongAnswer
