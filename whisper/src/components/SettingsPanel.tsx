import { useEffect, useRef } from 'react'
import { WHISPER_LANGUAGES, WHISPER_SUBTASKS } from '@/lib/constants'

interface SettingsPanelProps {
  language: string
  subtask: string
  onLanguageChange: (code: string) => void
  onSubtaskChange: (task: string) => void
  open: boolean
  onClose: () => void
}

export default function SettingsPanel({
  language, subtask, onLanguageChange, onSubtaskChange, open, onClose,
}: SettingsPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handler = () => onClose()
    dialog.addEventListener('close', handler)
    return () => dialog.removeEventListener('close', handler)
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      className="backdrop:bg-black/30 backdrop:backdrop-blur-sm rounded-2xl bg-white p-0 shadow-xl text-slate-900 [&::backdrop]:bg-black/30"
      onClick={e => { if (e.target === dialogRef.current) onClose() }}
    >
      <div className="w-[90vw] max-w-md p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Settings</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Language</label>
          <select
            value={language}
            onChange={e => onLanguageChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {WHISPER_LANGUAGES.map(l => (
              <option key={l.code} value={l.code}>{l.label}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Task</label>
          <select
            value={subtask}
            onChange={e => onSubtaskChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {WHISPER_SUBTASKS.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        <button
          onClick={onClose}
          className="w-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
        >
          Done
        </button>
      </div>
    </dialog>
  )
}
