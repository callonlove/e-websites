import { useCallback, useRef, useState } from 'react'
import { SUPPORTED_EXTENSIONS, MAX_FILE_SIZE } from '@/lib/constants'

interface AudioUploaderProps {
  onFile: (file: File) => void
  disabled?: boolean
}

export default function AudioUploader({ onFile, disabled }: AudioUploaderProps) {
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const accept = SUPPORTED_EXTENSIONS.join(',')

  const validate = useCallback((file: File) => {
    setError(null)
    if (file.size > MAX_FILE_SIZE) {
      setError('File too large. Maximum size is 100MB.')
      return false
    }
    return true
  }, [])

  const handleFile = useCallback((file: File) => {
    if (validate(file)) onFile(file)
  }, [onFile, validate])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }, [handleFile])

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 transition-colors ${
        dragging ? 'border-primary bg-indigo-50' : 'border-slate-300 hover:border-slate-400'
      } ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
    >
      <svg className="mb-4 h-12 w-12 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
      </svg>
      <p className="mb-1 text-base font-medium text-slate-700">
        Drop your audio or video file here
      </p>
      <p className="mb-4 text-sm text-slate-500">
        WAV, MP3, M4A, FLAC, OGG, MP4, WebM — up to 100MB
      </p>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
      >
        Browse files
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
      {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
    </div>
  )
}
