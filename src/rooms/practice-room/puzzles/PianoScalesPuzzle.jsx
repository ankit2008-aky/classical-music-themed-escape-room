
import { useCallback, useEffect, useState } from 'react'
import styles from './PianoScalesPuzzle.module.css'
import useWrongAnswer from './useWrongAnswer'

const notes = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C']
const correctSequence = ['C', 'D', 'G', 'A']

function PianoScalesPuzzle({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [isSolved, setIsSolved] = useState(false)

  const resetAttempt = useCallback(() => {
    setProgress(0)
  }, [])

  const { isWrong, handleWrongAnswer, handleAnimationEnd } =
    useWrongAnswer(resetAttempt)

  const handleNoteClick = (note) => {
    if (isSolved || isWrong) return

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
      className={`${styles.pianoScalesPuzzle} ${isWrong ? 'wrong-answer' : ''}`}
      onAnimationEnd={handleAnimationEnd}
    >
      <h2>Piano Scales</h2>

      <p>Complete the scale by selecting the missing notes in order.</p>

      <div className={styles.scaleDisplay} aria-live="polite">
        {notes.map((note, index) => {
          const isTargetNote = correctSequence.includes(note)
          const targetIndex = correctSequence.indexOf(note)

          const isCompleted = isTargetNote && targetIndex < progress

          // Keep the final repeated C visible.
          const shouldHide =
            isTargetNote && targetIndex >= 0 && !isCompleted

          return (
            <span key={`${note}-${index}`}>
              {shouldHide ? '_' : note}
            </span>
          )
        })}
      </div>

      <div className={styles.keyboard} aria-label="Piano keyboard">
        {notes.map((note, index) => (
          <button
            key={`${note}-${index}`}
            type="button"
            className={styles.key}
            onClick={() => handleNoteClick(note)}
            disabled={isSolved || isWrong}
            aria-label={`Play ${note}, key ${index + 1}`}
          >
            {note}
          </button>
        ))}
      </div>

      <p aria-live="polite">
        {isSolved
          ? 'Correct! Puzzle completed!'
          : `Notes selected: ${progress}/4`}
      </p>
    </div>
  )
}

export default PianoScalesPuzzle
