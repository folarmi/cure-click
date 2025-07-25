import { useState } from "react";
import { CustomCheckBox } from "../../components/ui/CustomCheckBox";
import { useForm } from "react-hook-form";
import { Text } from "@radix-ui/themes";
import { CustomButton } from "../../components/ui/CustomButton";
import { Medication } from "../../components/modals/Medication";
import { SidebarModal } from "../../components/ui/SidebarModal";
import { mockMedications } from "../../utils/data";
import { SearchInput } from "../../components/ui/SearchInput";
import { Prescription } from "../../utils/types";
import { DotsVerticalIcon, TrashIcon } from "@radix-ui/react-icons";

const Medicinal = () => {
  const { control } = useForm();
  const [medicationModal, setMedicationModal] = useState(false);
  const [, setSearchTerm] = useState("");
  const [filteredMeds, setFilteredMeds] = useState<string[]>([]);
  const [selectedMed, setSelectedMed] = useState<string | null>(null);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim() === "") {
      setFilteredMeds([]);
    } else {
      const matches = mockMedications?.filter((med) =>
        med.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredMeds(matches);
    }
  };

  const toggleMedicationModal = () => {
    setMedicationModal(!medicationModal);
  };

  const handleMedicationSelect = (med: string) => {
    setSelectedMed(med);
    toggleMedicationModal();
  };

  const handleAddPrescription = (data: Prescription) => {
    setPrescriptions((prev) => [...prev, data]);
    toggleMedicationModal();
  };

  const handleDeleteSelected = () => {
    const filtered = prescriptions.filter((item) => !item.selected);
    setPrescriptions(filtered);
  };

  return (
    <div className="">
      <SearchInput placeholder="Search for Meds..." onChange={handleSearch} />

      <div className="flex mt-4 items-center bg-weak_100 py-2 rounded px-3 justify-between">
        <CustomCheckBox
          control={control}
          name="check"
          onClick={() => setSearchTerm("")}
          text="Prescription Name"
        />
        <TrashIcon onClick={handleDeleteSelected} className="cursor-pointer" />
      </div>

      {filteredMeds.length > 0 && (
        <div className="mt-4 border border-gray-200 rounded p-2 space-y-2">
          {filteredMeds.map((med) => (
            <div
              key={med}
              onClick={() => handleMedicationSelect(med)}
              className="cursor-pointer hover:bg-gray-100 p-2 rounded"
            >
              {med}
            </div>
          ))}
        </div>
      )}

      <div className="mt-3">
        {filteredMeds?.length === 0 && prescriptions?.length === 0 && (
          <Text as="p" weight="medium" className="text-center">
            Search for Medications to configure them here
          </Text>
        )}

        {prescriptions.length > 0 && (
          <div className="mt-2 space-y-4">
            {prescriptions.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-[10px] px-3 rounded-lg border border-gray_Alpha_3 bg-token_surface shadow-sm w-full"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    onChange={() => {
                      const updated = [...prescriptions];
                      updated[index].selected = !updated[index].selected;
                      setPrescriptions(updated);
                    }}
                    className="mt-1 accent-primary"
                  />
                  <div>
                    <p className="font-medium text-[rgba(0, 5, 9, 0.89)] text-sm">
                      {`${item?.drugType}${" "}${item?.medication}${" "}${
                        item?.weight
                      }${item?.measurement} x ${item.quantity}`}{" "}
                    </p>
                    <p className="font-normal text-neutral_9 mt-1 text-sm">
                      {`${item?.frequency}x Daily for ${item?.duration}days`}
                    </p>
                  </div>
                </div>

                <button className="text-gray-600 hover:text-black">
                  <DotsVerticalIcon className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between w-full">
          <CustomButton
            variant="secondary"
            className="mr-6"
            onClick={() => setPrescriptions([])}
          >
            Clear Prescription
          </CustomButton>
          <CustomButton variant="primary" className="">
            Save Prescription
          </CustomButton>
        </div>
      </div>

      <SidebarModal show={medicationModal} onClose={toggleMedicationModal}>
        <div className="p-4">
          <Medication
            selectedMed={selectedMed!}
            toggleMedicationModal={toggleMedicationModal}
            onAddPrescription={handleAddPrescription}
          />
        </div>
      </SidebarModal>
    </div>
  );
};

export { Medicinal };
