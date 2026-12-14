
import { useState } from 'react'
import img from '../../assets/practice-room.webp'
import PianoScalesPuzzle from './puzzles/PianoScalesPuzzle'
import KeySignaturePuzzle from './puzzles/KeySignaturePuzzle'
import ViolinStringsPuzzle from './puzzles/ViolinStringsPuzzle'
import styles from './practice-room.module.css'

function PracticeRoom() {
  const [activeModal, setActiveModal] = useState(null)

  const renderModalContent = () => {
    switch (activeModal) {
      case 'piano':
        return <PianoScalesPuzzle />
      case 'sheet-music':
        return <KeySignaturePuzzle />
      case 'violin':
        return <ViolinStringsPuzzle />
      default:
        return null
    }
  }

  return (
    <div className={styles.practiceRoom}>
      <div className={styles.roomContainer}>
        <img src={img} alt="Practice Room" draggable={false} />

        <button
          type="button"
          className={`${styles.clickableObject} ${styles.keyboardHotspot}`}
          onClick={() => setActiveModal('piano')}
          title="Click the piano keys"
          aria-label="Open piano scales puzzle"
        />

        <button
          type="button"
          className={`${styles.clickableObject} ${styles.sheetMusicHotspot}`}
          onClick={() => setActiveModal('sheet-music')}
          title="Click the sheet music"
          aria-label="Open key signature puzzle"
        />

        <button
          type="button"
          className={`${styles.clickableObject} ${styles.violinHotspot}`}
          onClick={() => setActiveModal('violin')}
          title="Click the violin"
          aria-label="Open violin strings puzzle"
        />
      </div>

      {activeModal && (
        <div
          className={styles.modalOverlay}
          onClick={() => setActiveModal(null)}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <button
                className={styles.closeButton}
                onClick={() => setActiveModal(null)}
                aria-label="Close puzzle"
              >
                ×
              </button>
            </div>

            <div className={styles.modalBody}>{renderModalContent()}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PracticeRoom
