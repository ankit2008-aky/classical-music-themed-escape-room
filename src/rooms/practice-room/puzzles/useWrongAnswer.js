
import { useCallback, useState } from 'react'

function useWrongAnswer(resetAttempt) {
  const [isWrong, setIsWrong] = useState(false)

  const handleWrongAnswer = useCallback(() => {
    setIsWrong(true)
    resetAttempt()
  }, [resetAttempt])

  const handleAnimationEnd = useCallback(() => {
    setIsWrong(false)
  }, [])

  return {
    isWrong,
    handleWrongAnswer,
    handleAnimationEnd,
  }
}

export default useWrongAnswer
