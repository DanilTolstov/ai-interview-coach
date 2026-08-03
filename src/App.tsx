import { useMemo, useState } from 'react'
import './App.css'

type Review = {
  score: number
  strengths: string[]
  nextStep: string
}

function makeDemoReview(answer: string): Review {
  const words = answer.trim().split(/\s+/).filter(Boolean).length
  const mentionsResult = /result|impact|improv|metric|percent|%|польз|результ/i.test(answer)
  const mentionsAction = /built|led|implemented|created|shipped|сделал|внедрил|реализовал/i.test(answer)

  return {
    score: Math.min(92, 48 + Math.min(words, 120) / 3 + (mentionsResult ? 12 : 0) + (mentionsAction ? 8 : 0)),
    strengths: [
      words >= 45 ? 'Answer has enough detail to discuss.' : 'You started with a clear direction.',
      mentionsAction ? 'You describe your own contribution.' : 'The answer stays focused on the question.',
    ],
    nextStep: mentionsResult
      ? 'Add one sentence about the trade-off you made.'
      : 'Add a measurable outcome or user impact to make the story stronger.',
  }
}

function App() {
  const [role, setRole] = useState('Senior Frontend Engineer')
  const [answer, setAnswer] = useState('I rebuilt a slow dashboard, introduced component tests, and reduced the time needed to deliver new reports.')
  const [review, setReview] = useState<Review | null>(null)
  const wordCount = useMemo(() => answer.trim().split(/\s+/).filter(Boolean).length, [answer])

  return (
    <main className="coach">
      <section className="hero">
        <p className="eyebrow">AI-ready practice space</p>
        <h1>Interview Coach</h1>
        <p>Practice a concise answer, then get structured feedback before your next frontend interview.</p>
      </section>

      <section className="workspace" aria-label="Interview answer review">
        <div className="form-panel">
          <label>
            Target role
            <input value={role} onChange={(event) => setRole(event.target.value)} />
          </label>
          <label>
            Tell me about a project you are proud of
            <textarea value={answer} onChange={(event) => setAnswer(event.target.value)} rows={8} />
          </label>
          <div className="form-footer">
            <span>{wordCount} words</span>
            <button type="button" onClick={() => setReview(makeDemoReview(answer))} disabled={wordCount < 8}>
              Review my answer
            </button>
          </div>
          <p className="note">Demo mode uses local feedback rules. Connect a server-side model endpoint for production AI reviews.</p>
        </div>

        <aside className="review-card">
          <p className="eyebrow">{role}</p>
          {review ? (
            <>
              <div className="score">{Math.round(review.score)}<span>/100</span></div>
              <h2>What works</h2>
              <ul>{review.strengths.map((strength) => <li key={strength}>{strength}</li>)}</ul>
              <h2>Try next</h2>
              <p>{review.nextStep}</p>
            </>
          ) : (
            <div className="empty">
              <span>✦</span>
              <h2>Your feedback will appear here</h2>
              <p>Write a short answer and run a review to see an interview-ready structure.</p>
            </div>
          )}
        </aside>
      </section>
    </main>
  )
}

export default App
