import { useCallback, useEffect, useRef, useState } from 'react'
import { decodeAudioFile } from '@/lib/audio'

interface MicrophoneRecorderProps {
  onAudioReady: (audio: Float32Array, label: string, previewUrl: string) => void
  disabled?: boolean
}

export default function MicrophoneRecorder({ onAudioReady, disabled }: MicrophoneRecorderProps) {
  const [recording, setRecording] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<ReturnType<typeof setInterval>>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const startRecording = useCallback(async () => {
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : 'audio/webm'
      const mediaRecorder = new MediaRecorder(stream, { mimeType })
      chunksRef.current = []

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }

      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach(t => t.stop())
        const blob = new Blob(chunksRef.current, { type: mimeType })
        setProcessing(true)
        try {
          const file = new File([blob], 'microphone-recording.webm', { type: mimeType })
          const audio = await decodeAudioFile(file)
          const previewUrl = URL.createObjectURL(blob)
          onAudioReady(audio, 'Microphone recording', previewUrl)
        } catch (err) {
          setError(String(err))
        } finally {
          setProcessing(false)
        }
      }

      mediaRecorderRef.current = mediaRecorder
      mediaRecorder.start(1000)
      setRecording(true)
      setSeconds(0)
      timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000)
    } catch (err) {
      if (err instanceof DOMException && err.name === 'NotAllowedError') {
        setError('Microphone permission denied. Please allow access in your browser settings.')
      } else {
        setError(String(err))
      }
    }
  }, [onAudioReady])

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop()
    }
    if (timerRef.current) clearInterval(timerRef.current)
    setRecording(false)
  }, [])

  const fmtTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }

  if (!navigator.mediaDevices) {
    return <p className="text-sm text-slate-500">Microphone recording is not supported in this browser.</p>
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        {!recording ? (
          <button
            onClick={startRecording}
            disabled={disabled || processing}
            className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 disabled:opacity-50"
          >
            <span className="h-3 w-3 rounded-full bg-white" />
            Start Recording
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
          >
            <span className="h-3 w-3 animate-pulse rounded-full bg-white" />
            Stop Recording ({fmtTime(seconds)})
          </button>
        )}
        {processing && (
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <span className="text-sm text-slate-500">Processing...</span>
          </div>
        )}
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}
