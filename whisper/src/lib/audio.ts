const SCALING_FACTOR = Math.sqrt(2)

export async function decodeAudioFile(file: File | Blob): Promise<Float32Array> {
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
