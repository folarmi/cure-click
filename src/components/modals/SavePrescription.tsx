import { Text } from "@radix-ui/themes";
import { BiX } from "react-icons/bi";
import { CustomInput } from "../ui/CustomInput";
import { useForm } from "react-hook-form";
import { CustomButton } from "../ui/CustomButton";

type Prop = {
  toggleModal: () => void;
};

const SavePrescription = ({ toggleModal }: Prop) => {
  const { control } = useForm();
  return (
    <div className="w-[384px] bg-white rounded-lg p-6 border border-gray_3">
      <div className="flex items-center justify-between">
        <Text as="p" size="4" className="text-gray_12 font-semibold">
          Save Prescription
        </Text>
        <BiX className="w-5 h-5 cursor-pointer" onClick={toggleModal} />
      </div>
      <p className="text-gray_11 text-sm pt-1 pb-4">
        Please give this prescription a name for identification purposes
      </p>
      <form>
        <CustomInput name="name" control={control} label="" />
        <CustomButton className="my-6 w-full">
          Save and send prescription
        </CustomButton>
      </form>
    </div>
  );
};

export { SavePrescription };
