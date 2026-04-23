import { useMemo } from 'react'

interface TranscriptDisplayProps {
  text: string
  chunks?: Array<{ text: string; timestamp: [number, number] }>
}

export default function TranscriptDisplay({ text, chunks }: TranscriptDisplayProps) {
  const srt = useMemo(() => {
    if (!chunks?.length) return ''
    return chunks.map((c, i) => {
      const fmt = (s: number) => {
        const h = String(Math.floor(s / 3600)).padStart(2, '0')
        const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
        const sec = String(Math.floor(s % 60)).padStart(2, '0')
        const ms = String(Math.round((s % 1) * 1000)).padStart(3, '0')
        return `${h}:${m}:${sec},${ms}`
      }
      return `${i + 1}\n${fmt(c.timestamp[0])} --> ${fmt(c.timestamp[1])}\n${c.text.trim()}\n`
    }).join('\n')
  }, [chunks])

  const copy = () => navigator.clipboard.writeText(text)
  const download = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white text-left">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
        <h3 className="font-semibold text-slate-900">Transcript</h3>
        <div className="flex gap-2">
          <button onClick={copy} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
            Copy
          </button>
          <button onClick={() => download(text, 'transcript.txt')} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
            .txt
          </button>
          {srt && (
            <button onClick={() => download(srt, 'transcript.srt')} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
              .srt
            </button>
          )}
        </div>
      </div>
      <div className="max-h-80 overflow-y-auto p-5">
        {chunks?.length ? (
          <div className="space-y-1">
            {chunks.map((c, i) => (
              <p key={i} className="text-sm leading-relaxed text-slate-700">
                <span className="mr-2 inline-block w-20 shrink-0 text-xs text-slate-400 font-mono">
                  {formatTime(c.timestamp[0])}
                </span>
                {c.text.trim()}
              </p>
            ))}
          </div>
        ) : (
          <p className="whitespace-pre-wrap text-sm text-slate-700">{text}</p>
        )}
      </div>
    </div>
  )
}

function formatTime(s: number): string {
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${String(sec).padStart(2, '0')}`
}
