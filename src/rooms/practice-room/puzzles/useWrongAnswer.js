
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

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (!prefersReducedMotion) return undefined

    const timer = setTimeout(() => {
      setIsWrong(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [isWrong])

  return {
    isWrong,
    handleWrongAnswer,
    handleAnimationEnd,
  }
}

export default useWrongAnswer
