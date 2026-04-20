import { useCallback, useRef, useState } from 'react'
import { decodeAudioFile } from '@/lib/audio'

interface UrlInputProps {
  onAudioReady: (audio: Float32Array, label: string, previewUrl: string) => void
  disabled?: boolean
}

export default function UrlInput({ onAudioReady, disabled }: UrlInputProps) {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = useCallback(async () => {
    const trimmed = url.trim()
    if (!trimmed) return

    setLoading(true)
    setProgress(0)
    setError(null)

    try {
      const response = await fetch(trimmed)
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`)

      const contentLength = Number(response.headers.get('content-length') || 0)
      const reader = response.body?.getReader()
      if (!reader) throw new Error('Failed to read response')

      const chunks: Uint8Array[] = []
      let received = 0

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        chunks.push(value)
        received += value.length
        if (contentLength > 0) {
          setProgress(Math.round((received / contentLength) * 100))
        }
      }

      const blob = new Blob(chunks)
      const file = new File([blob], 'audio-from-url', { type: blob.type || 'audio/wav' })
      const audio = await decodeAudioFile(file)
      const previewUrl = URL.createObjectURL(blob)
      const label = new URL(trimmed).hostname + new URL(trimmed).pathname.slice(0, 30)
      onAudioReady(audio, label, previewUrl)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(msg.includes('Failed to fetch') || msg.includes('NetworkError')
        ? 'Could not fetch audio. The server may not allow cross-origin requests. Try downloading the file and using the File upload tab instead.'
        : msg)
    } finally {
      setLoading(false)
    }
  }, [url, onAudioReady])

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="url"
          value={url}
          onChange={e => setUrl(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          placeholder="https://example.com/audio.mp3"
          disabled={disabled || loading}
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
        />
        <button
          onClick={handleSubmit}
          disabled={disabled || loading || !url.trim()}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Load'}
        </button>
      </div>
      {loading && (
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}
