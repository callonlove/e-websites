export const SUPPORTED_AUDIO_FORMATS = [
  'audio/wav', 'audio/mpeg', 'audio/mp3', 'audio/mp4',
  'audio/webm', 'audio/ogg', 'audio/flac', 'audio/x-m4a',
] as const

export const SUPPORTED_VIDEO_FORMATS = [
  'video/mp4', 'video/webm', 'video/ogg', 'video/x-matroska',
] as const

export const SUPPORTED_EXTENSIONS = [
  '.wav', '.mp3', '.m4a', '.webm', '.ogg', '.flac', '.mp4', '.mkv',
] as const

export const MAX_FILE_SIZE = 100 * 1024 * 1024 // 100MB

export const WHISPER_MODEL = 'onnx-community/whisper-tiny'

export const FAQ_ITEMS = [
  {
    q: 'Is my audio data uploaded to any server?',
    a: 'No. All processing happens directly in your browser using WebAssembly. Your files never leave your device.',
  },
  {
    q: 'What audio formats are supported?',
    a: 'WAV, MP3, M4A, WebM, OGG, FLAC, and more. Video files (MP4, WebM) are also supported — audio is extracted automatically.',
  },
  {
    q: 'How accurate is the transcription?',
    a: 'We use OpenAI\'s Whisper AI model, which provides state-of-the-art accuracy for speech recognition across 99 languages.',
  },
  {
    q: 'Why is the first transcription slow?',
    a: 'The AI model (~75MB) needs to be downloaded on first use. After that, it\'s cached in your browser and loads instantly.',
  },
  {
    q: 'Is this tool free?',
    a: 'Yes, completely free with no limits. Since processing happens in your browser, there are no server costs to cover.',
  },
  {
    q: 'Can I transcribe long recordings?',
    a: 'Yes, but very long files (>30 minutes) may use significant browser memory. For best results, split into shorter segments.',
  },
] as const

export const TOOL_PAGES = [
  {
    slug: 'audio-to-text',
    title: 'Audio to Text Converter',
    description: 'Convert any audio file to text instantly. Supports WAV, MP3, M4A, FLAC, OGG and more. Free, private, and runs entirely in your browser.',
    h1: 'Audio to Text Converter',
    subtitle: 'Transcribe WAV, MP3, M4A, FLAC, OGG and 10+ audio formats — right in your browser.',
  },
  {
    slug: 'video-to-text',
    title: 'Video to Text Transcription',
    description: 'Extract speech from video files and convert to text. Supports MP4, WebM and more. Free, no upload required.',
    h1: 'Video to Text Transcription',
    subtitle: 'Extract spoken words from MP4, WebM and other video files — entirely in your browser.',
  },
  {
    slug: 'mp3-to-text',
    title: 'MP3 to Text Converter',
    description: 'Convert MP3 files to text for free. No registration, no upload. Browser-based AI transcription powered by Whisper.',
    h1: 'MP3 to Text Converter',
    subtitle: 'Turn your MP3 recordings into accurate text — no upload, no account needed.',
  },
  {
    slug: 'meeting-transcript',
    title: 'Meeting Transcript Generator',
    description: 'Generate transcripts from meeting recordings. Supports long audio files with timestamps. Free and private.',
    h1: 'Meeting Transcript Generator',
    subtitle: 'Turn meeting recordings into searchable transcripts with timestamps.',
  },
  {
    slug: 'subtitle-generator',
    title: 'Subtitle Generator — Auto Generate SRT',
    description: 'Automatically generate SRT subtitles from any audio or video file. Free, browser-based, no upload required.',
    h1: 'Auto Subtitle Generator',
    subtitle: 'Generate SRT/VTT subtitles from any audio or video — ready to use in your player.',
  },
] as const
