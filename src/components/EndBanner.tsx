import type { GameStatus } from '../types'

interface EndBannerProps {
  status: GameStatus
  answer: string | null
  /** Shown when there's another word to play. */
  onNext?: () => void
}

export function EndBanner({ status, answer, onNext }: EndBannerProps) {
  if (status === 'playing') return null
  const won = status === 'won'
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className={
          'rounded-lg px-4 py-3 text-center text-sm font-semibold ring-1 ' +
          (won
            ? 'bg-slate-800 text-white ring-slate-800'
            : 'bg-white text-slate-900 ring-amber-300')
        }
      >
        {won ? (
          <span>Nice work — you got it!</span>
        ) : (
          <span>
            Out of guesses. The word was <span className="font-bold">{answer}</span>.
          </span>
        )}
      </div>
      {onNext && (
        <button
          type="button"
          onClick={onNext}
          className="rounded-md bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 ring-1 ring-amber-500 hover:bg-amber-300"
        >
          Play another word
        </button>
      )}
    </div>
  )
}
