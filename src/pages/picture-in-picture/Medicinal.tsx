/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { CustomCheckBox } from "../../components/ui/CustomCheckBox";
import { useForm } from "react-hook-form";
import { Text } from "@radix-ui/themes";
import { CustomButton } from "../../components/ui/CustomButton";
import { Medication } from "../../components/modals/Medication";
import { SidebarModal } from "../../components/ui/SidebarModal";
import { SearchInput } from "../../components/ui/SearchInput";
import { MedicationType, Prescription } from "../../utils/types";
import { DotsVerticalIcon, TrashIcon } from "@radix-ui/react-icons";
import { SavePrescription } from "../../components/modals/SavePrescription";
import { useCustomMutation, useGetData } from "../../lib/apiCalls";
import { Loader } from "../../components/ui/Loader";
import { useAppSelector } from "../../lib/hook";
import { RootState } from "../../lib/store";
import { toast } from "react-toastify";

const Medicinal = () => {
  const { control } = useForm();
  const [medicationModal, setMedicationModal] = useState(false);
  const [, setSearchTerm] = useState("");
  const [filteredMeds, setFilteredMeds] = useState<string[]>([]);
  const [selectedMed, setSelectedMed] = useState<string | null>(null);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [savePrescription, setSavePrescription] = useState(false);
  const { publicId } = useAppSelector((state: RootState) => state.auth);

  const { data: medicationsData, isLoading: medicationsDataIsLoading } =
    useGetData({
      url: `appointment/api/medications/not-paginated`,
      queryKey: ["GetMedications"],
    });

  const medicationName = medicationsData?.data?.content.map(
    (med: MedicationType) => med?.name
  );

  const toggleMedicationModal = () => {
    setMedicationModal(!medicationModal);
  };

  const handleMedicationSelect = (med: string) => {
    setSelectedMed(med);
    toggleMedicationModal();
    setFilteredMeds([]);
  };

  const handleAddPrescription = (data: Prescription) => {
    setPrescriptions((prev) => [...prev, data]);
    toggleMedicationModal();
  };

  const handleDeleteSelected = () => {
    const filtered = prescriptions.filter((item) => !item.selected);
    setPrescriptions(filtered);
  };

  const toggleModal = () => {
    setSavePrescription(!savePrescription);
  };

  const sendPrescriptionMutation = useCustomMutation({
    endpoint: `appointment/api/appointments/metadata/${publicId}`,
    method: "put",
    errorMessage: (error: any) => error?.response?.data?.message,
    onSuccessCallback: () => {
      setPrescriptions([]);
    },
    onError: (data) => {
      toast.error(data?.response?.data?.message);
    },
  });

  const sendPrescription = () => {
    const medicinePrescriptions = prescriptions?.map((prescription) => ({
      name: prescription?.medication,
      measurement: Number(prescription?.weight),
      unit: prescription?.measurement,
      quantity: prescription.quantity,
      dosage: Number(prescription.dosageAmount),
      duration: Number(prescription.duration),
    }));

    const formData = {
      notes: "",
      medicinePrescriptions: medicinePrescriptions,
    };

    sendPrescriptionMutation.mutate(formData);
  };

  return (
    <>
      {medicationsDataIsLoading ? (
        <Loader />
      ) : (
        <div className="">
          <SearchInput
            data={medicationName}
            onResults={setFilteredMeds}
            placeholder="Search for Meds..."
          />

          <div className="flex mt-4 items-center bg-weak_100 py-2 rounded px-3 justify-between">
            <CustomCheckBox
              control={control}
              name="check"
              onClick={() => setSearchTerm("")}
              text="Prescription Name"
            />
            <TrashIcon
              onClick={handleDeleteSelected}
              className="cursor-pointer"
            />
          </div>

          {filteredMeds?.length > 0 && (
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

            {prescriptions?.length > 0 && (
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
              <CustomButton
                variant="primary"
                className=""
                onClick={sendPrescription}
                disabled={sendPrescriptionMutation.isPending}
                isLoading={sendPrescriptionMutation.isPending}
              >
                Save Prescription
              </CustomButton>
            </div>
          </div>

          <SidebarModal show={medicationModal} onClose={toggleMedicationModal}>
            <Medication
              selectedMed={selectedMed!}
              toggleMedicationModal={toggleMedicationModal}
              onAddPrescription={handleAddPrescription}
            />
          </SidebarModal>

          <SidebarModal show={savePrescription} onClose={toggleModal}>
            <SavePrescription toggleModal={toggleModal} />
          </SidebarModal>
        </div>
      )}
    </>
  );
};

export { Medicinal };
