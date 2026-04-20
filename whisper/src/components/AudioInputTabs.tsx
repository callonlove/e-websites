import { useCallback, useRef, useState } from 'react'
import { SUPPORTED_EXTENSIONS, MAX_FILE_SIZE } from '@/lib/constants'
import { decodeAudioFile } from '@/lib/audio'
import UrlInput from './UrlInput'
import MicrophoneRecorder from './MicrophoneRecorder'

type InputMode = 'file' | 'url' | 'microphone'

interface AudioInputTabsProps {
  onAudioReady: (audio: Float32Array, label: string, previewUrl: string) => void
  disabled?: boolean
}

export default function AudioInputTabs({ onAudioReady, disabled }: AudioInputTabsProps) {
  const [mode, setMode] = useState<InputMode>('file')
  const [dragging, setDragging] = useState(false)
  const [fileError, setFileError] = useState<string | null>(null)
  const [fileLoading, setFileLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const accept = SUPPORTED_EXTENSIONS.join(',')

  const handleFile = useCallback(async (file: File) => {
    setFileError(null)
    if (file.size > MAX_FILE_SIZE) {
      setFileError('File too large. Maximum size is 100MB.')
      return
    }
    setFileLoading(true)
    try {
      const audio = await decodeAudioFile(file)
      const previewUrl = URL.createObjectURL(file)
      onAudioReady(audio, file.name, previewUrl)
    } catch (err) {
      setFileError(String(err))
    } finally {
      setFileLoading(false)
    }
  }, [onAudioReady])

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

  const tabs: Array<{ key: InputMode; label: string; icon: ReactNode }> = [
    {
      key: 'file',
      label: 'Upload File',
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
        </svg>
      ),
    },
    {
      key: 'url',
      label: 'From URL',
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.54a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.34 8.342" />
        </svg>
      ),
    },
    {
      key: 'microphone',
      label: 'Record',
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
        </svg>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      {/* Tab tiles */}
      <div className="grid grid-cols-3 gap-3">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setMode(tab.key)}
            disabled={disabled}
            className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-colors ${
              mode === tab.key
                ? 'border-primary bg-indigo-50 text-primary'
                : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700'
            } disabled:opacity-50`}
          >
            {tab.icon}
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Mode content */}
      <div className="min-h-[80px]">
        {mode === 'file' && (
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 transition-colors ${
              dragging ? 'border-primary bg-indigo-50' : 'border-slate-300'
            } ${disabled || fileLoading ? 'opacity-50 pointer-events-none' : ''}`}
          >
            {fileLoading ? (
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                <span className="text-sm text-slate-600">Decoding audio...</span>
              </div>
            ) : (
              <>
                <p className="mb-2 text-sm text-slate-600">
                  Drop audio/video here, or{' '}
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="text-primary font-medium hover:underline"
                  >
                    browse files
                  </button>
                </p>
                <p className="text-xs text-slate-400">WAV, MP3, M4A, FLAC, OGG, MP4, WebM — up to 100MB</p>
                <input
                  ref={inputRef}
                  type="file"
                  accept={accept}
                  onChange={handleChange}
                  className="hidden"
                />
              </>
            )}
            {fileError && <p className="mt-2 text-sm text-red-500">{fileError}</p>}
          </div>
        )}

        {mode === 'url' && (
          <UrlInput onAudioReady={onAudioReady} disabled={disabled} />
        )}

        {mode === 'microphone' && (
          <MicrophoneRecorder onAudioReady={onAudioReady} disabled={disabled} />
        )}
      </div>
    </div>
  )
}

type ReactNode = React.ReactNode
