
import { useCallback, useEffect, useState } from 'react'
import styles from './ViolinStringsPuzzle.module.css'
import useWrongAnswer from './useWrongAnswer'

const correctSequence = ['G', 'D', 'A', 'E']

function ViolinStringsPuzzle({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [isSolved, setIsSolved] = useState(false)

  const resetAttempt = useCallback(() => {
    setProgress(0)
  }, [])

  const { isWrong, handleWrongAnswer, handleAnimationEnd } =
    useWrongAnswer(resetAttempt)

  const handleStringClick = (note) => {
    if (isSolved) return

    if (note === correctSequence[progress]) {
      const nextProgress = progress + 1
      setProgress(nextProgress)

      if (nextProgress === correctSequence.length) {
        setIsSolved(true)
      }
    } else {
      handleWrongAnswer()
    }
  }

  useEffect(() => {
    if (!isSolved) return undefined

    const timer = setTimeout(() => {
      onComplete?.()
    }, 700)

    return () => clearTimeout(timer)
  }, [isSolved, onComplete])

  return (
    <div
      className={`${styles.violinStringsPuzzle} ${isWrong ? 'wrong-answer' : ''}`}
      onAnimationEnd={handleAnimationEnd}
    >
      <h2>Violin Strings Puzzle</h2>

      <p>Select the strings from lowest to highest.</p>

      <div className={styles.violinContainer}>
        <div className={styles.violinScroll}></div>
        <div className={styles.violinNeck}></div>
        <div className={styles.violinFingerboard}></div>
        <div className={styles.violinBodyUpper}></div>
        <div className={styles.violinWaist}></div>
        <div className={styles.violinBodyLower}></div>

        <div className={styles.fHoleLeft}></div>
        <div className={styles.fHoleRight}></div>

        <div className={styles.violinBridge}></div>

        {correctSequence.map((note, index) => (
          <button
            key={note}
            type="button"
            className={`${styles.violinString} ${
              styles[`string${index + 1}`]
            }`}
            onClick={() => handleStringClick(note)}
            disabled={isSolved}
            aria-label={`Select ${note} string`}
            title={`${note} string`}
          />
        ))}

        <div className={styles.violinTailpiece}></div>
        <div className={styles.violinChinrest}></div>
      </div>

      <p aria-live="polite">
        {isSolved
          ? 'Correct! Puzzle completed!'
          : `Strings selected: ${progress}/4`}
      </p>
    </div>
  )
}

export default ViolinStringsPuzzle
