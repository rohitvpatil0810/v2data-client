// AudioWorklet processor: downsamples microphone audio to 16 kHz mono
// linear16 PCM and posts 100ms frames (1600 samples) to the main thread.
class PcmCaptureProcessor extends AudioWorkletProcessor {
	constructor() {
		super();
		this.buffer = new Float32Array(1600);
		this.count = 0;
	}

	process(inputs) {
		const channel = inputs[0] && inputs[0][0];
		if (!channel) return true;

		const ratio = sampleRate / 16000;
		for (let pos = 0; pos < channel.length; pos += ratio) {
			const index = Math.floor(pos);
			const fraction = pos - index;
			const current = channel[index];
			const next = channel[Math.min(index + 1, channel.length - 1)];
			const sample = current + (next - current) * fraction;
			this.buffer[this.count++] = Math.max(-1, Math.min(1, sample));

			if (this.count >= 1600) {
				const pcm = new Int16Array(1600);
				for (let i = 0; i < 1600; i++) {
					const value = Math.round(this.buffer[i] * 32767);
					pcm[i] = Math.max(-32768, Math.min(32767, value));
				}
				this.port.postMessage(pcm.buffer);
				this.buffer = new Float32Array(1600);
				this.count = 0;
			}
		}
		return true;
	}
}

registerProcessor('pcm-capture', PcmCaptureProcessor);
