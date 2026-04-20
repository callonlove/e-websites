import { useCallback, useRef, useState } from 'react'
import AudioUploader from './AudioUploader'
import ProgressBar from './ProgressBar'
import TranscriptDisplay from './TranscriptDisplay'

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
  data?: TranscriptionResult | [string, { chunks: TranscriptionChunk[] }]
}

type Phase = 'idle' | 'loading' | 'ready' | 'transcribing' | 'done' | 'error'

const SCALING_FACTOR = Math.sqrt(2)

async function decodeAudioFile(file: File): Promise<Float32Array> {
  const arrayBuffer = await file.arrayBuffer()
  const audioContext = new AudioContext({ sampleRate: 16000 })
  const audioBuffer = await audioContext.decodeAudioData(arrayBuffer)
  audioContext.close()

  if (audioBuffer.numberOfChannels === 2) {
    const left = audioBuffer.getChannelData(0)
    const right = audioBuffer.getChannelData(1)
    const audio = new Float32Array(left.length)
    for (let i = 0; i < audioBuffer.length; ++i) {
      audio[i] = SCALING_FACTOR * (left[i]! + right[i]!) / 2
    }
    return audio
  }

  return audioBuffer.getChannelData(0)
}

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
  const [fileName, setFileName] = useState<string | null>(null)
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
            // Model file loaded — remove from progress list
            setProgressItems(prev =>
              prev.filter(item => item.file !== (message as any).file), // eslint-disable-line @typescript-eslint/no-explicit-any
            )
            break
          case 'ready':
            setPhase('ready')
            setProgressItems([])
            break
          case 'update': {
            // Partial update with [text, {chunks}]
            setPhase('transcribing')
            const updateData = message.data as [string, { chunks: TranscriptionChunk[] }]
            if (updateData) {
              setOutput({
                text: updateData[0],
                chunks: updateData[1].chunks,
              })
            }
            break
          }
          case 'complete': {
            setPhase('done')
            const completeData = message.data as TranscriptionResult
            if (completeData) {
              setOutput(completeData)
            }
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

  const handleFile = useCallback(async (file: File) => {
    setFileName(file.name)
    setErrorMsg(null)
    setOutput(null)
    setProgressItems([])
    setPhase('loading')

    try {
      const audio = await decodeAudioFile(file)
      pendingAudioRef.current = audio

      const worker = getWorker()
      worker.postMessage({ audio })
    } catch (err) {
      setPhase('error')
      setErrorMsg(String(err))
    }
  }, [getWorker])

  const reset = useCallback(() => {
    setPhase('idle')
    setProgressItems([])
    setOutput(null)
    setErrorMsg(null)
    setFileName(null)
  }, [])

  // Compute overall progress from progressItems
  const overallProgress = progressItems.length > 0
    ? Math.round(
      progressItems.reduce((sum, item) => sum + item.progress, 0) / progressItems.length,
    )
    : 0

  const isModelLoading = phase === 'loading'

  return (
    <div className="space-y-6">
      {phase === 'idle' && (
        <AudioUploader onFile={handleFile} />
      )}

      {phase === 'error' && (
        <div className="space-y-4">
          {errorMsg && <p className="text-sm text-red-500">{errorMsg}</p>}
          <AudioUploader onFile={handleFile} />
        </div>
      )}

      {phase !== 'idle' && phase !== 'error' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`h-3 w-3 rounded-full ${phase === 'done' ? 'bg-green-500' : 'bg-primary animate-pulse'}`} />
              <span className="text-sm font-medium text-slate-700">{fileName}</span>
            </div>
            <button onClick={reset} className="text-sm text-slate-400 hover:text-slate-600">
              Start over
            </button>
          </div>

          {isModelLoading && (
            <div className="space-y-3">
              <ProgressBar label="Loading AI model..." progress={overallProgress} />
              {progressItems.map(item => (
                <div key={item.file} className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>{item.file}</span>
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
                timestamp: [
                  c.timestamp[0],
                  c.timestamp[1] ?? 0,
                ] as [number, number],
              }))}
            />
          )}
        </div>
      )}

      {phase === 'done' && (
        <AudioUploader onFile={handleFile} />
      )}
    </div>
  )
}
