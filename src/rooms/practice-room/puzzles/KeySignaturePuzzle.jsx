
import { useCallback, useEffect, useState } from 'react'
import styles from './KeySignaturePuzzle.module.css'
import useWrongAnswer from './useWrongAnswer'

const correctCode = '3250'

function KeySignaturePuzzle({ onComplete }) {
  const [code, setCode] = useState('')
  const [isSolved, setIsSolved] = useState(false)

  const resetAttempt = useCallback(() => {
    setCode('')
  }, [])

  const { isWrong, handleWrongAnswer, handleAnimationEnd } =
    useWrongAnswer(resetAttempt)

  const handleDigit = (digit) => {
    if (isSolved || isWrong || code.length >= 4) return
    setCode((previous) => previous + digit)
  }

  const checkCode = () => {
    if (code.length !== 4 || isSolved || isWrong) return

    if (code === correctCode) {
      setIsSolved(true)
    } else {
      handleWrongAnswer()
    }
  }

  const handleKeyDown = (event) => {
    if (isSolved || isWrong) return

    // Submit a complete code when Enter is pressed,
    // even if a keypad button currently has focus.
    if (event.key === 'Enter' && code.length === 4) {
      event.preventDefault()
      checkCode()
      return
    }

    // Let focused keypad buttons handle their normal activation.
    if (event.target !== event.currentTarget) return

    if (event.key >= '0' && event.key <= '9') {
      event.preventDefault()
      handleDigit(event.key)
    } else if (event.key === 'Backspace') {
      event.preventDefault()
      setCode((previous) => previous.slice(0, -1))
    } else if (event.key === 'Enter') {
      checkCode()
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
      className={`${styles.keySignaturePuzzle} ${isWrong ? 'wrong-answer' : ''}`}
      onAnimationEnd={handleAnimationEnd}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <h2>Key Signature Puzzle</h2>

      <p>Find the number of sharps or flats in each key.</p>

      <div className={styles.clues}>
        <p>A major = 3 sharps</p>
        <p>Bb major = 2 flats</p>
        <p>B major = 5 sharps</p>
        <p>C major = 0 sharps or flats</p>
      </div>

      <div
        className={styles.codeDisplay}
        aria-label={`Entered code: ${code}`}
        aria-live="polite"
      >
        {code.padEnd(4, '_').split('').join(' ')}
      </div>

      <div className={styles.keypad}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map(
          (digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => handleDigit(digit)}
              disabled={isSolved || isWrong}
            >
              {digit}
            </button>
          ),
        )}
      </div>

      <button
        type="button"
        className={styles.openButton}
        onClick={checkCode}
        disabled={code.length !== 4 || isSolved || isWrong}
      >
        Open
      </button>

      <p aria-live="polite">
        {isSolved ? 'Correct! Puzzle completed!' : 'Enter the 4-digit code.'}
      </p>
    </div>
  )
}

export default KeySignaturePuzzle
