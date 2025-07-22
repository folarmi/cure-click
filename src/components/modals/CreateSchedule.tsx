/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, Flex, Switch, Text } from "@radix-ui/themes";
import { BiX } from "react-icons/bi";
import { CustomInput } from "../ui/CustomInput";
import { useForm } from "react-hook-form";
import { useCallback, useEffect, useState } from "react";
import { useCustomMutation } from "../../lib/apiCalls";
import { useQueryClient } from "@tanstack/react-query";
// import { CalendarFormValues } from "../../utils/types";
import { useAppSelector } from "../../lib/hook";
import { RootState } from "../../lib/store";
import { combineDateAndTimeUTC } from "../../utils/types";
import { calculateEndTime } from "../../utils/util";
import { format } from "date-fns";
// import { CustomTimePicker } from "../ui/CustomTimePicker";

type Prop = {
  toggleAvailabilityModal: () => void;
  selectedDate: Date | null;
};

const CreateSchedule = ({ toggleAvailabilityModal, selectedDate }: Prop) => {
  const [isSwitchEnabled, setIsSwitchEnabled] = useState(false);
  const { control, getValues, handleSubmit, setValue } = useForm<any>({
    defaultValues: {
      date: selectedDate,
    },
  });
  const queryClient = useQueryClient();
  const { publicId } = useAppSelector((state: RootState) => state.auth);
  // const { fields, append, remove } = useFieldArray({
  //   control,
  //   name: "timeSlots",
  // });

  // const addTimeSlot = () => {
  //   append({ startTime: "", endTime: "" });
  // };

  const handleSwitchChange = () => {
    setIsSwitchEnabled((prevState) => !prevState);
  };

  useEffect(() => {
    if (selectedDate) {
      const formattedDate = format(selectedDate, "yyyy-MM-dd");
      const formattedTime = format(selectedDate, "HH:mm");
      setValue("date", formattedDate);
      setValue("startTime", formattedTime);
      setValue(`endTime`, calculateEndTime(formattedTime));
    }
  }, [selectedDate, setValue]);

  const updateDoctorAvailableSessionMutation = useCustomMutation({
    endpoint: `appointment/api/doctors/available-sessions`,
    successMessage: () => "Available Sessions Updated sucessfully",
    errorMessage: (error: any) => error?.response?.data?.remark,
    method: "put",
    onSuccessCallback: () => {
      queryClient.invalidateQueries({
        queryKey: ["GetDoctorAvailableSessions"],
      });
      toggleAvailabilityModal();
    },
  });

  const submitAvailableSessions = useCallback(
    async (data: any) => {
      const payload = {
        doctorPublicId: publicId,
        dateTime: combineDateAndTimeUTC(data.date, data.startTime),
        recurring: isSwitchEnabled,
        timezone: "Africa/Lagos",
      };

      await updateDoctorAvailableSessionMutation.mutateAsync(payload);
    },
    [getValues]
  );

  const handleStartTimeChange = (value: string) => {
    setValue(`startTime`, value);
    setValue(`endTime`, calculateEndTime(value));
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
      {/* One time slot */}
      <form
        className="mt-4 flex flex-col gap-y-4"
        onSubmit={handleSubmit(submitAvailableSessions)}
      >
        <CustomInput
          label="Date"
          type="date"
          control={control}
          name="date"
          rules={{ required: "Date is required" }}
        />

        <CustomInput
          label="Start Time"
          type="time"
          control={control}
          name="startTime"
          rules={{ required: "Date is required" }}
          onValueChange={(value) => handleStartTimeChange(value)}
        />
        <CustomInput
          label="End Time"
          type="time"
          control={control}
          name="endTime"
          disabled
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
          // loading={updateDoctorAvailableSessionMutation.isPending}
          disabled={updateDoctorAvailableSessionMutation.isPending}
          className=" bg-grass_9 font-medium text-lg mt-4 cursor-pointer"
        >
          Create Schedule
        </Button>
      </form>

      {/* Multiple time slot */}
      {/* <form
        className="mt-4 flex flex-col gap-y-4"
        onSubmit={handleSubmit(submitAvailableSessions)}
      >
        <CustomInput
          label="Date"
          type="date"
          control={control}
          name="date"
          rules={{ required: "Date is required" }}
        />


        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-medium">Time Slots</h3>
            <button
              type="button"
              onClick={addTimeSlot}
              className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
            >
              Add Time Slot
            </button>
          </div>

          {fields.map((field, index) => (
            <div key={field.id} className="flex gap-4 items-end">
              <CustomInput
                label={`Slot ${index + 1} Start`}
                type="time"
                control={control}
                name={`timeSlots.${index}.startTime`}
                rules={{ required: "Start time is required" }}
              />

              <CustomInput
                label={`Slot ${index + 1} End`}
                type="time"
                control={control}
                name={`timeSlots.${index}.endTime`}
                rules={{ required: "End time is required" }}
              />

              <button
                type="button"
                onClick={() => remove(index)}
                className="mb-1 px-2 py-1 bg-red-500 text-white rounded text-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <Flex gap="2" justify="between" align="center">
          <p className="text-sm font-normal">Make Recurring</p>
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
          disabled={updateDoctorAvailableSessionMutation.isPending}
          className="bg-grass_9 font-medium text-lg mt-4 cursor-pointer"
        >
          Create Schedule
        </Button>
      </form> */}
    </div>
  );
};

export { CreateSchedule };
