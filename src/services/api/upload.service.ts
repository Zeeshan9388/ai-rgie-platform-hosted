export const UploadService = {
  uploadDocument: async (file: File) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true, fileUrl: `/uploads/${file.name}` };
  },
  analyzeDocument: async (documentId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { status: "processing", documentId };
  },
};
