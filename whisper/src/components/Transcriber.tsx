import { useCallback, useEffect, useRef, useState } from 'react'
import AudioInputTabs from './AudioInputTabs'
import ProgressBar from './ProgressBar'
import TranscriptDisplay from './TranscriptDisplay'
import SettingsPanel from './SettingsPanel'
import { WHISPER_LANGUAGES } from '@/lib/constants'

interface TranscriptionChunk {
  text: string
  timestamp: [number, number | null]
}

interface TranscriptionResult {
  text: string
  chunks: TranscriptionChunk[]
}

interface WorkerMessage {
  status: string
  file?: string
  loaded?: number
  total?: number
  progress?: number
  name?: string
  data?: TranscriptionResult | [string, { chunks: TranscriptionChunk[] }] | Error
}

type Phase = 'idle' | 'audioReady' | 'loading' | 'transcribing' | 'done' | 'error'

export default function Transcriber() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [progressItems, setProgressItems] = useState<Array<{
    file: string
    loaded: number
    progress: number
    total: number
    name: string
    status: string
  }>>([])
  const [output, setOutput] = useState<TranscriptionResult | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [sourceLabel, setSourceLabel] = useState<string | null>(null)
  const [audioPreviewUrl, setAudioPreviewUrl] = useState<string | null>(null)
  const [language, setLanguage] = useState('auto')
  const [subtask, setSubtask] = useState('transcribe')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const workerRef = useRef<Worker | null>(null)
  const pendingAudioRef = useRef<Float32Array | null>(null)

  const getWorker = useCallback(() => {
    if (!workerRef.current) {
      workerRef.current = new Worker(
        new URL('@/workers/whisper.worker.ts', import.meta.url),
        { type: 'module' },
      )
      workerRef.current.addEventListener('message', (event: MessageEvent<WorkerMessage>) => {
        const message = event.data
        switch (message.status) {
          case 'initiate':
            setPhase('loading')
            setProgressItems(prev => [...prev, message as any]) // eslint-disable-line @typescript-eslint/no-explicit-any
            break
          case 'progress':
            setProgressItems(prev =>
              prev.map(item =>
                item.file === (message as any).file // eslint-disable-line @typescript-eslint/no-explicit-any
                  ? { ...item, progress: (message as any).progress } // eslint-disable-line @typescript-eslint/no-explicit-any
                  : item,
              ),
            )
            break
          case 'done':
            setProgressItems(prev =>
              prev.filter(item => item.file !== (message as any).file), // eslint-disable-line @typescript-eslint/no-explicit-any
            )
            break
          case 'ready':
            setProgressItems([])
            break
          case 'update': {
            setPhase('transcribing')
            const updateData = message.data as [string, { chunks: TranscriptionChunk[] }]
            if (updateData) {
              setOutput({ text: updateData[0], chunks: updateData[1].chunks })
            }
            break
          }
          case 'complete': {
            setPhase('done')
            const completeData = message.data as TranscriptionResult
            if (completeData) setOutput(completeData)
            break
          }
          case 'error':
            setPhase('error')
            setErrorMsg(String(message.data ?? 'Unknown error'))
            break
        }
      })
    }
    return workerRef.current
  }, [])

  const handleAudioReady = useCallback((audio: Float32Array, label: string, previewUrl: string) => {
    pendingAudioRef.current = audio
    setSourceLabel(label)
    setAudioPreviewUrl(previewUrl)
    setOutput(null)
    setErrorMsg(null)
    setPhase('audioReady')
  }, [])

  const startTranscription = useCallback(() => {
    if (!pendingAudioRef.current) return
    setPhase('loading')
    setProgressItems([])
    setOutput(null)
    const worker = getWorker()
    worker.postMessage({
      audio: pendingAudioRef.current,
      language: language !== 'auto' ? language : undefined,
      subtask: subtask === 'translate' ? 'translate' : undefined,
    })
  }, [language, subtask, getWorker])

  const reset = useCallback(() => {
    if (audioPreviewUrl) URL.revokeObjectURL(audioPreviewUrl)
    setPhase('idle')
    setProgressItems([])
    setOutput(null)
    setErrorMsg(null)
    setSourceLabel(null)
    setAudioPreviewUrl(null)
    pendingAudioRef.current = null
  }, [audioPreviewUrl])

  useEffect(() => {
    return () => {
      if (audioPreviewUrl) URL.revokeObjectURL(audioPreviewUrl)
    }
  }, [audioPreviewUrl])

  const overallProgress = progressItems.length > 0
    ? Math.round(progressItems.reduce((sum, item) => sum + item.progress, 0) / progressItems.length)
    : 0

  const languageLabel = WHISPER_LANGUAGES.find(l => l.code === language)?.label ?? 'Auto-detect'

  return (
    <div className="space-y-6">
      {phase === 'idle' && (
        <AudioInputTabs onAudioReady={handleAudioReady} />
      )}

      {phase === 'audioReady' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-green-500" />
              <span className="text-sm font-medium text-slate-700">{sourceLabel}</span>
            </div>
            <button onClick={reset} className="text-sm text-slate-400 hover:text-slate-600">
              Change audio
            </button>
          </div>

          {audioPreviewUrl && (
            <audio controls src={audioPreviewUrl} className="w-full h-12 rounded-lg" />
          )}

          <div className="flex items-center justify-between">
            <button
              onClick={() => setSettingsOpen(true)}
              className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary transition-colors"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {languageLabel} / {subtask === 'translate' ? 'Translate' : 'Transcribe'}
            </button>
          </div>

          <button
            onClick={startTranscription}
            className="w-full rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            Transcribe Audio
          </button>

          <SettingsPanel
            language={language}
            subtask={subtask}
            onLanguageChange={setLanguage}
            onSubtaskChange={setSubtask}
            open={settingsOpen}
            onClose={() => setSettingsOpen(false)}
          />
        </div>
      )}

      {(phase === 'loading' || phase === 'transcribing' || phase === 'done') && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`h-3 w-3 rounded-full ${phase === 'done' ? 'bg-green-500' : 'bg-primary animate-pulse'}`} />
              <span className="text-sm font-medium text-slate-700">{sourceLabel}</span>
            </div>
            <button onClick={reset} className="text-sm text-slate-400 hover:text-slate-600">
              Start over
            </button>
          </div>

          {phase === 'loading' && (
            <div className="space-y-3">
              <ProgressBar label="Loading AI model..." progress={overallProgress} />
              {progressItems.map(item => (
                <div key={item.file} className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span className="truncate max-w-[80%]">{item.file}</span>
                    <span>{Math.round(item.progress)}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {phase === 'transcribing' && !output && (
            <div className="flex items-center gap-3 py-2">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              <span className="text-sm text-slate-600">Transcribing audio...</span>
            </div>
          )}

          {(phase === 'transcribing' || phase === 'done') && output && (
            <TranscriptDisplay
              text={output.text}
              chunks={output.chunks.map(c => ({
                text: c.text,
                timestamp: [c.timestamp[0], c.timestamp[1] ?? 0] as [number, number],
              }))}
            />
          )}
        </div>
      )}

      {phase === 'error' && (
        <div className="space-y-4">
          {errorMsg && <p className="text-sm text-red-500">{errorMsg}</p>}
          <AudioInputTabs onAudioReady={handleAudioReady} />
        </div>
      )}

      {phase === 'done' && (
        <AudioInputTabs onAudioReady={(audio, label, previewUrl) => {
          reset()
          // Use setTimeout to ensure reset completes before setting new audio
          setTimeout(() => handleAudioReady(audio, label, previewUrl), 0)
        }} />
      )}
    </div>
  )
}
