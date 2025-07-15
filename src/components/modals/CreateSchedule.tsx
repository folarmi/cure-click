import { Flex, Text } from "@radix-ui/themes";
import { BiX } from "react-icons/bi";
import { CustomInput } from "../ui/CustomInput";
import { useForm } from "react-hook-form";
import { useState } from "react";

type Prop = {
  toggleAvailabilityModal: () => void;
};

const CreateSchedule = ({ toggleAvailabilityModal }: Prop) => {
  const { control } = useForm();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-[448px]">
      <Flex justify="between" align="center">
        <Text weight="medium" size="3" className="text-gray12">
          Create Availability Schedule
        </Text>
        <BiX
          className="w-6 h-6 cursor-pointer"
          onClick={toggleAvailabilityModal}
        />
      </Flex>
      <form className="mt-4 flex flex-col gap-y-4">
        <CustomInput
          label="Date"
          type="date"
          control={control}
          name="email"
          rules={{ required: "Date is required" }}
        />
        <CustomInput
          label="Start Time"
          type="time"
          control={control}
          name="startTime"
          rules={{ required: "Date is required" }}
        />
        <CustomInput
          label="End Time"
          type="time"
          control={control}
          name="endTime"
          rules={{ required: "Date is required" }}
        />
      </form>
    </div>
  );
};

export { CreateSchedule };
