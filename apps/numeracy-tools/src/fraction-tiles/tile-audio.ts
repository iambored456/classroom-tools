const cues = {
  drop: { duration: .1, pitch: 335, fall: 220, tone: .2, air: .08 },
  remove: { duration: .19, pitch: 220, fall: 155, tone: .065, air: .34 },
}

export function playTileCue(context: AudioContext, cue: keyof typeof cues, denominator = 1) {
  const { duration, pitch, fall, tone, air } = cues[cue]
  const harmonic = cue === 'drop' ? denominator : 1
  const buffer = context.createBuffer(1, Math.ceil(duration * context.sampleRate), context.sampleRate)
  const samples = buffer.getChannelData(0)
  let phase = 0
  let noise = 0

  for (let i = 0; i < samples.length; i++) {
    const time = i / context.sampleRate
    const progress = time / duration
    phase += 2 * Math.PI * (pitch - fall * Math.sqrt(progress)) * harmonic / context.sampleRate
    noise = .83 * noise + .17 * (2 * Math.random() - 1)
    const envelope = Math.min(1, time / .004) * (1 - progress) ** 3
    samples[i] = envelope * (tone * (Math.sin(phase) + .3 * Math.sin(phase * 2.4)) + air * noise)
  }

  const source = context.createBufferSource()
  source.buffer = buffer
  source.connect(context.destination)
  source.onended = () => source.disconnect()
  source.start()
}
