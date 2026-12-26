// Process a single selected recording away from the UI thread.
// Match the noise to the local energy of the field recording so quiet gaps stay quiet.
self.onmessage = ({ data }: MessageEvent<{ channels: Float32Array[]; dark: boolean }>) => {
  for (const pcm of data.channels) {
    let low = 0,
      power = 0;
    const alpha = data.dark ? 0.035 : 0.25;
    const normalizer = Math.sqrt((3 * (2 - alpha)) / alpha);
    for (let i = 0; i < pcm.length; i++) {
      const sample = pcm[i];
      power += 0.00035 * (sample * sample - power);
      low += alpha * (Math.random() * 2 - 1 - low);
      const texture = low * normalizer * Math.sqrt(power);
      pcm[i] = sample * 0.9 + texture * 0.1;
    }
  }
  self.postMessage(data.channels, { transfer: data.channels.map((channel) => channel.buffer) });
};
export {};
