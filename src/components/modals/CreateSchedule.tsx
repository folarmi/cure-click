import { Button, Flex, Switch, Text } from "@radix-ui/themes";
import { BiX } from "react-icons/bi";
import { CustomInput } from "../ui/CustomInput";
import { useForm } from "react-hook-form";
import { useState } from "react";

type Prop = {
  toggleAvailabilityModal: () => void;
};

const CreateSchedule = ({ toggleAvailabilityModal }: Prop) => {
  const [isSwitchEnabled, setIsSwitchEnabled] = useState(false);
  const { control } = useForm();

  const handleSwitchChange = () => {
    setIsSwitchEnabled((prevState) => !prevState);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-[448px]">
      <Flex justify="between" align="center">
        <Text size="4" className="text-gray12 font-semibold">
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
        <Flex gap="2" justify="between" align="center">
          <p className="text-sm font-normal">Make Reoccuring</p>
          <Switch
            variant="soft"
            className={`relative w-fit h-fit rounded-full transition-colors 
        ${isSwitchEnabled ? "bg-accent_9" : "bg-gray-300"}`}
            size="2"
            checked={isSwitchEnabled}
            onCheckedChange={handleSwitchChange}
          />
        </Flex>

        <Button
          size="3"
          className=" bg-grass_9 font-medium text-lg mt-4 cursor-pointer"
        >
          Create Schedule
        </Button>
      </form>
    </div>
  );
};

export { CreateSchedule };
