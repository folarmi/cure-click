/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import { useDebounce } from "../../hooks/useDebounce";
import "react-quill/dist/quill.snow.css";
import { useCustomMutation } from "../../lib/apiCalls";
import { toast } from "react-toastify";

type NotesEditorProps = {
  appointmentId: string;
  initialContent?: string; // HTML
};

const NotesEditor = ({
  appointmentId,
  initialContent = "",
}: NotesEditorProps) => {
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState<
    "idle" | "saving" | "saved" | "not Saved"
  >("idle");

  const debouncedContent = useDebounce(content, 1000);

  const saveDoctorNotesMutation = useCustomMutation({
    endpoint: `appointment/api/appointments/metadata/${appointmentId}`,
    method: "put",
    onMutate: () => {
      setStatus("saving");
    },
    errorMessage: (error: any) => error?.response?.data?.message,
    onSuccessCallback: () => {
      setStatus("saved");
    },
    onError: (data) => {
      setStatus("not Saved");
      toast.error(data?.response?.data?.message);
    },
  });

  const saveDoctorNote = (debouncedContent: string) => {
    const formData = {
      notes: debouncedContent,
      medicinePrescriptions: [],
    };

    saveDoctorNotesMutation.mutate(formData);
  };

  useEffect(() => {
    if (!debouncedContent || debouncedContent === initialContent) return;

    // const saveNotes = async () => {
    //   setStatus("saving");
    //   try {
    //     await axios.put(`/api/appointments/${appointmentId}/notes`, {
    //       notes: debouncedContent,
    //     });
    //   } catch (error) {
    //     console.error("Failed to save notes:", error);
    //   }
    // };

    // saveNotes();
    saveDoctorNote(debouncedContent);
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
        {status === "not Saved" && "Not Saved"}
      </div>
    </div>
  );
};

export { NotesEditor };
