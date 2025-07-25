/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import { CustomButton } from "../ui/CustomButton";
import CustomSelect from "../ui/CustomSelect";
import { useState } from "react";
import { Text } from "@radix-ui/themes";
import { BiX } from "react-icons/bi";
import { QuantityCounter } from "../ui/QuantityCounter";
import { Prescription } from "../../utils/types";

type Prop = {
  toggleMedicationModal: () => void;
  selectedMed: string;
  onAddPrescription: (data: Prescription) => void;
};

const quantityOptions = [
  { label: "500", value: "500" },
  { label: "1000", value: "1000" },
];

const measurementOptions = [
  { label: "Mg", value: "mg" },
  { label: "Ml", value: "ml" },
];

const dosageUnits = [
  { label: "Tablets", value: "Tab." },
  { label: "Capsules", value: "Cap." },
];

const durationOptions = [
  { label: "3 Days", value: "3" },
  { label: "5 Days", value: "5" },
  { label: "7 Days", value: "7" },
  { label: "10 Days", value: "10" },
];

const Medication = ({
  toggleMedicationModal,
  selectedMed,
  onAddPrescription,
}: Prop) => {
  const { control, handleSubmit } = useForm();
  const [quantity, setQuantity] = useState(1);
  const [dosageAmount, setDosageAmount] = useState(1);
  const [frequency, setFrequency] = useState(1);

  const onSubmit = (formData: any) => {
    const prescription = {
      medication: selectedMed,
      quantity,
      weight: formData.weight,
      measurement: formData.measurementOptions || "",
      dosageAmount,
      drugType: formData?.drugType,
      dosageUnit: formData.dosage || "",
      frequency,
      duration: formData.duration || "",
    };
    onAddPrescription(prescription);
  };

  return (
    <div className="w-full bg-white rounded-lg p-6 border border-gray_3 max-w-md">
      <div className="flex items-center justify-between">
        <Text as="p" size="4" className="text-gray_12 font-semibold">
          {selectedMed}
        </Text>

        <BiX
          className="w-5 h-5 cursor-pointer"
          onClick={toggleMedicationModal}
        />
      </div>

      <form className="mt-6">
        {/* Measurement */}
        <label className="block text-lg font-medium text-black_contrast mb-1">
          Measurement
        </label>
        <div className="flex gap-2 mb-4">
          <CustomSelect
            control={control}
            name="weight"
            options={quantityOptions}
            placeholder=""
          />
          <CustomSelect
            control={control}
            name="measurementOptions"
            placeholder=""
            options={measurementOptions}
          />
        </div>

        {/* Quantity */}
        <label className="block text-lg font-medium text-black_contrast mb-1">
          Quantity
        </label>
        <QuantityCounter quantity={quantity} setQuantity={setQuantity} />

        {/* Dosage */}
        <label className="block text-lg font-medium text-black_contrast mb-1">
          Dosage
        </label>
        <div className="flex flex-wrap gap-2 mb-4">
          <QuantityCounter
            quantity={dosageAmount}
            setQuantity={setDosageAmount}
          />

          <div className="w-[100px]">
            <CustomSelect
              options={dosageUnits}
              control={control}
              name="drugType"
              placeholder=""
              className=""
            />
          </div>

          <QuantityCounter
            quantity={frequency}
            setQuantity={setFrequency}
            showX
          />
        </div>

        {/* Duration */}
        <label className="block text-lg font-medium text-black_contrast mb-1">
          Duration
        </label>
        <CustomSelect
          control={control}
          name="duration"
          options={durationOptions}
          label=""
          placeholder=""
          className="mb-6"
        />

        <CustomButton
          type="button"
          onClick={handleSubmit(onSubmit)}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          Add to Prescription
        </CustomButton>
      </form>
    </div>
  );
};

export { Medication };

// {
//     "medication": "Paracetamol",
//     "quantity": 2,
//     "measurement": "",
//     "dosageAmount": 2,
//     "dosageUnit": "",
//     "frequency": 1,
//     "duration": ""
// }
