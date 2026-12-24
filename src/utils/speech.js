export function speakText(text, handlers = {}) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return false
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 0.88
  const voice = window.speechSynthesis.getVoices().find((item) => /^en(-|_)/i.test(item.lang))
  if (voice) utterance.voice = voice
  utterance.onstart = handlers.onStart ?? null
  utterance.onboundary = handlers.onBoundary ?? null
  utterance.onend = handlers.onEnd ?? null
  utterance.onerror = handlers.onEnd ?? null
  window.speechSynthesis.speak(utterance)
  return true
}

export function speakSequence(lines, onFinish, onLine) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return false
  window.speechSynthesis.cancel()
  let index = 0
  const playNext = () => {
    if (index >= lines.length) {
      onFinish?.()
      return
    }
    const line = lines[index++]
    onLine?.(line, index - 1)
    const utterance = new SpeechSynthesisUtterance(line.text)
    utterance.lang = 'en-US'
    utterance.rate = 0.88
    const voice = window.speechSynthesis.getVoices().find((item) => /^en(-|_)/i.test(item.lang))
    if (voice) utterance.voice = voice
    utterance.onend = () => window.setTimeout(playNext, 320)
    utterance.onerror = playNext
    window.speechSynthesis.speak(utterance)
  }
  playNext()
  return true
}
