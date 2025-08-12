import { prescriptionTabs } from "../../utils/data";
import { Labs } from "./Labs";
import { Medicinal } from "./Medicinal";

type Prop = {
  activePrescription: string | null;
  setActivePrescription: (name: string) => void;
};

const Prescriptions = ({ activePrescription, setActivePrescription }: Prop) => {
  const handleTabClick = (name: string) => {
    setActivePrescription(name);
  };

  return (
    <div className="mt-4 w-full">
      {!activePrescription && (
        <>
          {prescriptionTabs.map(({ id, name }) => {
            return (
              <div
                key={id}
                onClick={() => handleTabClick(name)}
                className="w-full bg-neutral_alpha_3 mb-4 flex items-center justify-center py-2 cursor-pointer"
              >
                <p className="font-medium text-neutral_11 text-sm">{name}</p>
              </div>
            );
          })}
        </>
      )}

      {activePrescription === "Medicinal Prescription" && (
        <div>
          <section className="mt-4 ">
            <Medicinal />
          </section>
        </div>
      )}
      {activePrescription === "Lab Prescription" && (
        <div>
          <section className="mt-4 ">
            <Labs />
          </section>
        </div>
      )}
    </div>
  );
};

export { Prescriptions };
