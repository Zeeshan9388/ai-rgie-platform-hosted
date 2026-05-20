export const VoiceService = {
  startSpeechToText: async () => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { status: "ready", message: "Voice transcription placeholder available." };
  },
  synthesizeSpeech: async (text: string) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { status: "ready", audioUrl: "/audio/mock-response.mp3", text };
  },
};
