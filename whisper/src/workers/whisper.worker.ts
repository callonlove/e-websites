/* eslint-disable camelcase */
import { pipeline, env } from '@huggingface/transformers'

env.allowLocalModels = false

let transcriber: any = null // eslint-disable-line @typescript-eslint/no-explicit-any

self.addEventListener('message', async (event) => {
  const message = event.data

  try {
    const output = await transcribe(message.audio, message.language, message.subtask)
    if (output === null) return

    self.postMessage({
      status: 'complete',
      data: output,
    })
  } catch (error) {
    self.postMessage({
      status: 'error',
      data: error,
    })
  }
})

async function transcribe(
  audio: Float32Array,
  language?: string,
  subtask?: string,
) {
  if (!transcriber) {
    transcriber = await pipeline(
      'automatic-speech-recognition',
      'onnx-community/whisper-tiny',
      {
        progress_callback: (data: Record<string, unknown>) => {
          self.postMessage(data)
        },
      },
    )
  }

  const time_precision =
    transcriber.processor.feature_extractor.config.chunk_length /
    transcriber.model.config.max_source_positions

  const chunks_to_process: Array<{
    tokens: number[]
    finalised: boolean
    [key: string]: any // eslint-disable-line @typescript-eslint/no-explicit-any
  }> = [{ tokens: [], finalised: false }]

  function chunk_callback(chunk: Record<string, any>) { // eslint-disable-line @typescript-eslint/no-explicit-any
    const last = chunks_to_process[chunks_to_process.length - 1]!
    Object.assign(last, chunk)
    last.finalised = true
    if (!chunk.is_last) {
      chunks_to_process.push({ tokens: [], finalised: false })
    }
  }

  function callback_function(item: Array<{ output_token_ids: number[] }>) {
    const last = chunks_to_process[chunks_to_process.length - 1]!
    last.tokens = [...item[0]!.output_token_ids]

    const data = transcriber.tokenizer._decode_asr(chunks_to_process, {
      time_precision: time_precision,
      return_timestamps: true,
      force_full_sequences: false,
    })

    self.postMessage({
      status: 'update',
      data,
    })
  }

  const output = await transcriber(audio, {
    top_k: 0,
    do_sample: false,
    chunk_length_s: 30,
    stride_length_s: 5,
    return_timestamps: true,
    force_full_sequences: false,
    callback_function,
    chunk_callback,
    ...(language && language !== 'auto' ? { language } : {}),
    ...(subtask === 'translate' ? { task: 'translate' } : {}),
  })

  return output
}
