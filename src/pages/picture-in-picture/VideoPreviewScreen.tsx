import { useState } from "react";
import ZegoVideoCall from "../../hooks/ZegoVideoCall";
import { Appointment } from "../../utils/types";
import { Sidebar } from "./Sidebar";

const mockAppointment: Appointment = {
  publicId: "demo",
  appointmentDate: "2025-07-24",
  appointmentTime: "13:00",
  appointmentStatus: "PENDING",
  topic: "Demo Appointment",
  doctor: {
    firstname: "Grace",
    lastname: "Osakwe",
  },
  patient: {
    firstname: "James",
    lastname: "Bello",
  },
} as Appointment;

const VideoPreviewScreen = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar mock */}
      {sidebarOpen && (
        <div className="w-[410px] border-r bg-white flex-shrink-0 overflow-y-auto p-5">
          <Sidebar />
        </div>
      )}

      {/* Zego UI */}
      <div className="flex-1 relative bg-black">
        <ZegoVideoCall
          token="fake" // won’t be used in designMode
          userID="designer"
          username="UI Preview"
          selectedAppointment={mockAppointment}
          toggleModal={() => {}}
          designMode={true} // 👈 Enables fake preview
          toggleSidebar={toggleSidebar}
        />
      </div>
    </div>
  );
};

export { VideoPreviewScreen };
