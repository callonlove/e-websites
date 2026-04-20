import { Link } from 'react-router-dom'

const FOOTER_LINKS = [
  { to: '/audio-to-text', label: 'Audio to Text' },
  { to: '/video-to-text', label: 'Video to Text' },
  { to: '/mp3-to-text', label: 'MP3 to Text' },
  { to: '/meeting-transcript', label: 'Meeting Transcript' },
  { to: '/subtitle-generator', label: 'Subtitle Generator' },
]

const TRUST_LINKS = [
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Service' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Blog' },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <h3 className="font-semibold text-slate-900 mb-3">Whisper Transcribe</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Free browser-based speech-to-text powered by Whisper AI.
              Your files never leave your device.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 mb-3">Tools</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-slate-500 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 mb-3">Company</h3>
            <ul className="space-y-2">
              {TRUST_LINKS.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-slate-500 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Whisper Transcribe. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
