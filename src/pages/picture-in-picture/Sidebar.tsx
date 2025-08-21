// import { Appointment } from "../../utils/types";
import avatar from "../../assets/avatar.svg";
import { Text } from "@radix-ui/themes";
import { videoSideBarTab } from "../../utils/data";
import { useState } from "react";
import { NotesEditor } from "./NotesEditor";
import { Prescriptions } from "./Prescriptions";
import { BiArrowBack } from "react-icons/bi";

// http://localhost:5175/dashboard/appointments/video-ui-preview

// type Prop = {
//   appointment?: Appointment;
// };

const Sidebar = () => {
  const [activeTab, setActiveTab] = useState("Prescriptions");
  const [activePrescription, setActivePrescription] = useState<null | string>(
    "Medicinal Prescription"
  );

  return (
    <div className="w-full">
      {activePrescription && (
        <div className="flex items-center mb-6">
          <BiArrowBack
            className="text-[#68696A] cursor-pointer"
            onClick={() => setActivePrescription(null)}
          />
          <Text as="p" className="cabin font-bold pl-2" size="4">
            {activePrescription === "Medicinal Prescription"
              ? " Medicinal Prescription"
              : "Lab Prescription"}
          </Text>
        </div>
      )}

      <div className="flex items-center  bg-alpha_2  rounded-xl p-3">
        <img src={avatar} />
        <div className="ml-2">
          <Text as="p" size="4" className="font-bold cabin">
            Kenneth Benjamin
          </Text>
          <Text as="p" size="2" weight="regular" className="cabin">
            Male, 42years, Blood Group O+
          </Text>
        </div>
      </div>

      <main className="mt-6 mb-4 w-full flex items-center justify-between">
        <div className="flex border-b border-[#9EA1B733]">
          {videoSideBarTab.map(({ id, name }) => (
            <Text
              as="p"
              size="2"
              key={id}
              onClick={() => setActiveTab(name)}
              className={`cabin px-4 py-3 cursor-pointer transition-colors duration-200
        ${
          activeTab === name
            ? "text-grass_9 font-semibold border-b-2 border-green-600"
            : "text-grey_200 font-medium"
        }`}
            >
              {name}
            </Text>
          ))}
        </div>
      </main>

      {activeTab === "Notes" && (
        <NotesEditor appointmentId="2345654" initialContent="" />
      )}
      {activeTab === "Prescriptions" && (
        <div className="w-full">
          <Prescriptions
            activePrescription={activePrescription}
            setActivePrescription={setActivePrescription}
          />
        </div>
      )}
    </div>
  );
};

export { Sidebar };
