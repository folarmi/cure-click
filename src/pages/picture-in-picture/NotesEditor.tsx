import { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import axios from "axios";
import { useDebounce } from "../../hooks/useDebounce";
import "react-quill/dist/quill.snow.css";

type NotesEditorProps = {
  appointmentId: string;
  initialContent?: string; // HTML
};

const NotesEditor = ({
  appointmentId,
  initialContent = "",
}: NotesEditorProps) => {
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");

  const debouncedContent = useDebounce(content, 1000);

  useEffect(() => {
    if (!debouncedContent || debouncedContent === initialContent) return;

    const saveNotes = async () => {
      setStatus("saving");
      try {
        await axios.put(`/api/appointments/${appointmentId}/notes`, {
          notes: debouncedContent,
        });
        setStatus("saved");
      } catch (error) {
        console.error("Failed to save notes:", error);
      }
    };

    saveNotes();
  }, [debouncedContent, appointmentId, initialContent]);

  return (
    <div className="w-full">
      <div className="whitespace-nowrap bg-white overflow-hidden">
        <ReactQuill
          theme="snow"
          value={content}
          // value={content}
          onChange={setContent}
          // className="min-h-screen"
        />
      </div>

      <div className="text-right text-xs text-gray-500 mt-1">
        {status === "saving" && "Saving..."}
        {status === "saved" && "✓ Saved"}
      </div>
    </div>
  );
};

export { NotesEditor };
