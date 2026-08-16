import { useState } from 'react'
import { Plus, Trash2, Eye, ImagePlus, ListChecks, GripVertical, CheckCircle2, Timer, Zap, ChevronDown } from 'lucide-react'
import Button from '../components/ui/Button'
import GlassCard from '../components/ui/GlassCard'
import { CATEGORIES } from '../data/categories'

const QUESTION_TYPES = [
  { id: 'mc', label: 'Multiple Choice' },
  { id: 'tf', label: 'True / False' },
  { id: 'image', label: 'Image Question' },
  { id: 'ma', label: 'Multiple Answers' },
]

const DIFFICULTIES = ['Easy', 'Medium', 'Hard']
const TIME_LIMITS = [10, 15, 20, 30, 60]
const POINTS_OPTIONS = [500, 1000, 2000]

const COVERS = [
  { id: 'purple', class: 'from-purple to-violet' },
  { id: 'blue', class: 'from-electric to-cyan' },
  { id: 'ocean', class: 'from-deep to-electric' },
  { id: 'sunset', class: 'from-pink to-yellow' },
  { id: 'forest', class: 'from-green to-cyan' },
  { id: 'galaxy', class: 'from-violet to-pink' },
]

const newQuestion = () => ({
  id: Date.now() + Math.random(),
  type: 'mc',
  text: '',
  image: '',
  options: ['', '', '', ''],
  correct: [0],
  timeLimit: 20,
  points: 1000,
})

const initialState = {
  title: '',
  description: '',
  category: 'general',
  difficulty: 'Easy',
  cover: 'purple',
  questions: [newQuestion()],
}

function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-white/70 mb-2">{label}</span>
      {children}
      {hint && <span className="block mt-1.5 text-xs text-white/35">{hint}</span>}
    </label>
  )
}

const inputClass =
  'w-full glass rounded-xl px-4 py-3 text-white placeholder-white/35 outline-none focus:border-cyan/50 transition-all duration-300 focus:shadow-[0_0_0_3px_rgba(22,217,255,0.15)]'

function Select({ value, onChange, options, disabled }) {
  return (
    <div className="relative">
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} appearance-none pr-10 cursor-pointer ${disabled ? 'opacity-40' : ''}`}
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-navy">
            {o}
          </option>
        ))}
      </select>
      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
    </div>
  )
}

function QuestionEditor({ question, index, onChange, onRemove, canRemove }) {
  const update = (patch) => onChange({ ...question, ...patch })

  const setType = (type) => {
    const options =
      type === 'tf'
        ? ['True', 'False']
        : type === 'image'
          ? ['', '', '', '']
          : ['', '', '', '']
    const correct = type === 'tf' ? [0] : type === 'ma' ? [] : [0]
    update({ type, options, correct })
  }

  const toggleCorrect = (i) => {
    if (question.type === 'ma') {
      const has = question.correct.includes(i)
      update({ correct: has ? question.correct.filter((c) => c !== i) : [...question.correct, i] })
    } else {
      update({ correct: [i] })
    }
  }

  return (
    <GlassCard className="p-5">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <GripVertical size={18} className="text-white/25 shrink-0" />
        <span className="font-display font-bold text-sm px-2.5 py-1 rounded-lg bg-white/8 text-cyan">
          Q{index + 1}
        </span>
        <div className="flex-1 flex items-center gap-2 overflow-x-auto">
          {QUESTION_TYPES.map((t) => (
            <button
              key={t.id}
              onClick={() => setType(t.id)}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                question.type === t.id
                  ? 'bg-gradient-to-r from-purple to-electric text-white glow-purple'
                  : 'bg-white/6 text-white/55 hover:text-white hover:bg-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button
          onClick={onRemove}
          disabled={!canRemove}
          className="p-2 rounded-lg text-white/40 hover:text-pink hover:bg-pink/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Remove question"
        >
          <Trash2 size={17} />
        </button>
      </div>

      {/* Question text */}
      <input
        type="text"
        value={question.text}
        onChange={(e) => update({ text: e.target.value })}
        placeholder="Type your question..."
        className={inputClass}
      />

      {/* Image URL for image questions */}
      {question.type === 'image' && (
        <div className="mt-3">
          <div className="relative">
            <ImagePlus size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35" />
            <input
              type="text"
              value={question.image}
              onChange={(e) => update({ image: e.target.value })}
              placeholder="Paste an image URL (optional)"
              className={`${inputClass} pl-11`}
            />
          </div>
          {question.image && (
            <img
              src={question.image}
              alt="Question preview"
              className="mt-3 rounded-xl w-full max-h-40 object-cover"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          )}
        </div>
      )}

      {/* Options */}
      <div className="mt-4 space-y-2">
        {question.options.map((opt, i) => (
          <div key={i} className="flex items-center gap-2">
            <button
              onClick={() => toggleCorrect(i)}
              className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                question.correct.includes(i)
                  ? 'bg-gradient-to-br from-green to-cyan text-navy glow-cyan'
                  : 'bg-white/6 text-white/40 hover:bg-white/12'
              }`}
              aria-label={`Mark option ${i + 1} as correct`}
            >
              <CheckCircle2 size={16} />
            </button>
            <input
              type="text"
              value={opt}
              onChange={(e) => {
                const options = [...question.options]
                options[i] = e.target.value
                update({ options })
              }}
              placeholder={`Option ${i + 1}`}
              className={`${inputClass} flex-1 py-2.5 ${
                question.correct.includes(i) ? 'border-green/40' : ''
              }`}
            />
          </div>
        ))}
      </div>

      {/* Settings row */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Field label="Time limit">
          <div className="relative">
            <Timer size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35" />
            <select
              value={question.timeLimit}
              onChange={(e) => update({ timeLimit: Number(e.target.value) })}
              className={`${inputClass} appearance-none pl-9 pr-8 py-2.5 text-sm cursor-pointer`}
            >
              {TIME_LIMITS.map((t) => (
                <option key={t} value={t} className="bg-navy">
                  {t}s
                </option>
              ))}
            </select>
          </div>
        </Field>
        <Field label="Points">
          <div className="relative">
            <Zap size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-yellow" />
            <select
              value={question.points}
              onChange={(e) => update({ points: Number(e.target.value) })}
              className={`${inputClass} appearance-none pl-9 pr-8 py-2.5 text-sm cursor-pointer`}
            >
              {POINTS_OPTIONS.map((p) => (
                <option key={p} value={p} className="bg-navy">
                  {p}
                </option>
              ))}
            </select>
          </div>
        </Field>
        <div className="flex items-end">
          <span className="text-xs text-white/35 pb-3">
            {question.type === 'ma' ? 'Select all correct answers' : 'Green mark = correct answer'}
          </span>
        </div>
      </div>
    </GlassCard>
  )
}

function QuizPreview({ quiz }) {
  const first = quiz.questions[0]
  const cover = COVERS.find((c) => c.id === quiz.cover)
  return (
    <div className="sticky top-24">
      <GlassCard className="overflow-hidden">
        <div className={`h-28 bg-gradient-to-br ${cover?.class || COVERS[0].class} relative flex items-center justify-center`}>
          <span className="font-display font-bold text-3xl text-white/90">
            {quiz.title || 'Untitled Quiz'}
          </span>
          <span className="absolute top-3 right-3 text-[10px] font-semibold uppercase tracking-wider bg-navy/50 backdrop-blur rounded-full px-2.5 py-1">
            Preview
          </span>
        </div>
        <div className="p-5">
          <p className="text-xs text-white/50 line-clamp-2 min-h-[2rem]">
            {quiz.description || 'Your description will appear here...'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
            <span className="px-2.5 py-1 rounded-full bg-white/8 text-white/70">
              {CATEGORIES.find((c) => c.id === quiz.category)?.name}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/8 text-white/70">{quiz.difficulty}</span>
            <span className="px-2.5 py-1 rounded-full bg-white/8 text-white/70">
              {quiz.questions.length} questions
            </span>
          </div>

          {first && (
            <div className="mt-5 rounded-2xl bg-navy/60 border border-white/10 p-4">
              <div className="flex items-center justify-between text-[11px] text-white/45 mb-3">
                <span>Question 1 / {quiz.questions.length}</span>
                <span className="flex items-center gap-1">
                  <Timer size={12} /> {first.timeLimit}s
                </span>
              </div>
              <p className="font-display font-semibold text-sm leading-snug min-h-[2.5rem]">
                {first.text || 'Your question will appear here...'}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {first.options.map((opt, i) => (
                  <span
                    key={i}
                    className={`rounded-xl px-3 py-2.5 text-xs font-semibold border ${
                      first.correct.includes(i)
                        ? 'border-green/50 bg-green/15 text-green'
                        : 'border-white/10 bg-white/5 text-white/70'
                    }`}
                  >
                    {opt || `Option ${i + 1}`}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  )
}

export default function CreatePage() {
  const [quiz, setQuiz] = useState(initialState)

  const updateQuiz = (patch) => setQuiz((q) => ({ ...q, ...patch }))

  const updateQuestion = (id, updated) =>
    setQuiz((q) => ({ ...q, questions: q.questions.map((item) => (item.id === id ? updated : item)) }))

  const addQuestion = () => setQuiz((q) => ({ ...q, questions: [...q.questions, newQuestion()] }))

  const removeQuestion = (id) =>
    setQuiz((q) => ({ ...q, questions: q.questions.filter((item) => item.id !== id) }))

  const saveQuiz = () => {
    if (!quiz.title.trim()) {
      alert('Please add a quiz title before saving.')
      return
    }
    if (quiz.questions.some((item) => !item.text.trim())) {
      alert('Every question needs a title.')
      return
    }
    alert('Quiz saved! 🎉 (Demo mode — connect a backend to persist it.)')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <header className="animate-fade-up">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan mb-3">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-cyan" />
          Create
        </span>
        <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
          Build your <span className="text-gradient">quiz</span>
        </h1>
        <p className="mt-3 text-white/60 text-lg max-w-lg">
          Set up the details, add questions and watch the live preview update as you go.
        </p>
      </header>

      <div className="mt-10 grid lg:grid-cols-[1fr_380px] gap-8 items-start">
        {/* Left: editor */}
        <div className="space-y-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          {/* Quiz info */}
          <GlassCard className="p-6">
            <h2 className="font-display font-bold text-lg mb-5 flex items-center gap-2">
              <ListChecks size={18} className="text-electric" />
              Quiz details
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Quiz title">
                <input
                  type="text"
                  value={quiz.title}
                  onChange={(e) => updateQuiz({ title: e.target.value })}
                  placeholder="e.g. Space Odyssey"
                  className={inputClass}
                />
              </Field>
              <Field label="Category">
                <Select
                  value={quiz.category}
                  onChange={(v) => updateQuiz({ category: v })}
                  options={CATEGORIES.map((c) => c.name)}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Description">
                  <textarea
                    value={quiz.description}
                    onChange={(e) => updateQuiz({ description: e.target.value })}
                    placeholder="Describe what players will learn..."
                    rows={2}
                    className={`${inputClass} resize-none`}
                  />
                </Field>
              </div>
              <Field label="Difficulty">
                <Select value={quiz.difficulty} onChange={(v) => updateQuiz({ difficulty: v })} options={DIFFICULTIES} />
              </Field>
              <Field label="Cover image" hint="Choose a cover style">
                <div className="flex items-center gap-2 pt-1">
                  {COVERS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => updateQuiz({ cover: c.id })}
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.class} transition-all ${
                        quiz.cover === c.id ? 'ring-2 ring-white scale-110' : 'opacity-60 hover:opacity-100'
                      }`}
                      aria-label={`Cover ${c.id}`}
                    />
                  ))}
                </div>
              </Field>
            </div>
          </GlassCard>

          {/* Questions */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg flex items-center gap-2">
                <ListChecks size={18} className="text-cyan" />
                Questions
                <span className="text-sm text-white/40 font-normal">({quiz.questions.length})</span>
              </h2>
            </div>
            {quiz.questions.map((question, i) => (
              <QuestionEditor
                key={question.id}
                question={question}
                index={i}
                onChange={(updated) => updateQuestion(question.id, updated)}
                onRemove={() => removeQuestion(question.id)}
                canRemove={quiz.questions.length > 1}
              />
            ))}
            <button
              onClick={addQuestion}
              className="w-full py-4 rounded-2xl border-2 border-dashed border-white/15 text-white/55 hover:text-white hover:border-cyan/50 hover:bg-cyan/5 transition-all font-medium flex items-center justify-center gap-2 group"
            >
              <Plus size={18} className="transition-transform group-hover:rotate-90 duration-300" />
              Add Question
            </button>
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setQuiz(initialState)}>
              Reset
            </Button>
            <Button onClick={saveQuiz}>
              Save Quiz
            </Button>
          </div>
        </div>

        {/* Right: live preview */}
        <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-2 text-xs text-white/45 font-semibold uppercase tracking-wider mb-3">
            <Eye size={14} className="text-green" />
            Live preview
          </div>
          <QuizPreview quiz={quiz} />
        </div>
      </div>
    </div>
  )
}
