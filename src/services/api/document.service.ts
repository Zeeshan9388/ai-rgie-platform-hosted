import { supabase } from "@/lib/supabase";
import { DocumentItem, DocumentStatus } from "@/types";
import toast from "react-hot-toast";

export const DocumentService = {
  /**
   * Get all documents for a user or project
   */
  list: async (userId: string, projectId?: string): Promise<DocumentItem[]> => {
    try {
      let query = supabase
        .from("documents")
        .select("*")
        .eq("user_id", userId);

      if (projectId) {
        query = query.eq("project_id", projectId);
      }

      const { data, error } = await query.order("created_at", {
        ascending: false,
      });

      if (error) {
        console.error("Failed to fetch documents:", error);
        return [];
      }

      return (data || []) as DocumentItem[];
    } catch (error) {
      console.error("Get documents error:", error);
      return [];
    }
  },

  /**
   * Get single document
   */
  getDocument: async (documentId: string): Promise<DocumentItem | null> => {
    try {
      const { data, error } = await supabase
        .from("documents")
        .select("*")
        .eq("id", documentId)
        .single();

      if (error) {
        console.error("Failed to fetch document:", error);
        return null;
      }

      return data as DocumentItem;
    } catch (error) {
      console.error("Get document error:", error);
      return null;
    }
  },

  /**
   * Upload document file
   */
  uploadFile: async (
    userId: string,
    file: File,
    projectId?: string
  ): Promise<DocumentItem | null> => {
    try {
      // Upload file to storage
      const fileName = `${userId}/${Date.now()}_${file.name}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("documents")
        .upload(fileName, file);

      if (uploadError) {
        toast.error("Failed to upload file");
        return null;
      }

      // Get file type
      let fileType: "pdf" | "image" | "word" | "text" | "other" = "other";
      if (file.type.includes("pdf")) fileType = "pdf";
      else if (file.type.includes("image")) fileType = "image";
      else if (file.type.includes("word") || file.name.endsWith(".docx"))
        fileType = "word";
      else if (file.type.includes("text")) fileType = "text";

      // Create document record
      const { data, error } = await supabase
        .from("documents")
        .insert({
          user_id: userId,
          project_id: projectId || null,
          title: file.name,
          file_name: file.name,
          file_path: uploadData.path,
          file_type: fileType,
          file_size: file.size,
          ocr_status: "pending",
        })
        .select()
        .single();

      if (error) {
        // Clean up uploaded file
        await supabase.storage.from("documents").remove([uploadData.path]);
        toast.error("Failed to save document record");
        return null;
      }

      toast.success("Document uploaded successfully");
      return data as DocumentItem;
    } catch (error) {
      toast.error("Failed to upload document");
      console.error("Upload document error:", error);
      return null;
    }
  },

  /**
   * Update document OCR status
   */
  updateOCRStatus: async (
    documentId: string,
    status: DocumentStatus,
    extractedText?: string
  ): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from("documents")
        .update({
          ocr_status: status,
          extracted_text: extractedText || null,
        })
        .eq("id", documentId);

      if (error) {
        console.error("Failed to update OCR status:", error);
        return false;
      }

      return true;
    } catch (error) {
      console.error("Update OCR status error:", error);
      return false;
    }
  },

  /**
   * Delete document
   */
  delete: async (documentId: string, filePath: string): Promise<boolean> => {
    try {
      // Delete from storage
      const { error: storageError } = await supabase.storage
        .from("documents")
        .remove([filePath]);

      if (storageError) {
        console.error("Failed to delete file:", storageError);
      }

      // Delete record
      const { error } = await supabase
        .from("documents")
        .delete()
        .eq("id", documentId);

      if (error) {
        toast.error("Failed to delete document");
        return false;
      }

      toast.success("Document deleted successfully");
      return true;
    } catch (error) {
      toast.error("Failed to delete document");
      console.error("Delete document error:", error);
      return false;
    }
  },

  /**
   * Get signed URL for document download
   */
  getDownloadUrl: async (filePath: string): Promise<string | null> => {
    try {
      const { data, error } = await supabase.storage
        .from("documents")
        .createSignedUrl(filePath, 3600);

      if (error) {
        console.error("Failed to get download URL:", error);
        return null;
      }

      return data.signedUrl;
    } catch (error) {
      console.error("Get download URL error:", error);
      return null;
    }
  },
};
