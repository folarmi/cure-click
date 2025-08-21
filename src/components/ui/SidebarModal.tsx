import { ReactNode } from "react";

type SidebarModalProps = {
  show: boolean;
  onClose: () => void;
  children: ReactNode;
};

const SidebarModal = ({ show, onClose, children }: SidebarModalProps) => {
  if (!show) return null;

  return (
    <>
      {show && (
        <div
          className="fixed inset-0 bg-transparent bg-black bg-opacity-50 backdrop-blur-sm z-50"
          onClick={onClose}
        ></div>
      )}

      <div className="absolute inset-0 z-50 flex flex-col justify-center items-start p-4">
        {/* <div className="relative w-full max-w-sm bg-transparent shadow-md p-6"> */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl"
        >
          &times;
        </button>
        {children}
        {/* </div> */}
      </div>
    </>
  );
};

export { SidebarModal };
