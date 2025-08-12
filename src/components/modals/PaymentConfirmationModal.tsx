/* eslint-disable @typescript-eslint/no-explicit-any */
import { Badge, Box, Button, Flex, Text } from "@radix-ui/themes";
import { useCustomMutation, useGetData } from "../../lib/apiCalls";
import mark from "../../assets/paymentSuccess.svg";
import { RootState } from "../../lib/store";
import { useAppSelector } from "../../lib/hook";
import { combineDateAndTimeToISO } from "../../utils/calendarutil";
import { format, parseISO } from "date-fns";

type Prop = {
  status: string | null;
  toggleModal: () => void;
  createAppointment: () => void;
  transactionID: string | null;
  serviceFee: string | null;
};

const PaymentConfirmationModal = ({
  createAppointment,
  transactionID,
  serviceFee,
}: Prop) => {
  const { selectedDate, timeSlot, doctorId } = useAppSelector(
    (state: RootState) => state.schedule
  );

  const { userType, userObject } = useAppSelector(
    (state: RootState) => state.auth
  );

  const { data: doctorData } = useGetData({
    url: `appointment/api/doctors/${doctorId}`,
    queryKey: ["GetSingleDoctor", doctorId],
    enabled: userType === "patient" && !!doctorId,
  });

  const verifyPaymentMutation = useCustomMutation({
    endpoint: `payment/api/flutterwave/verify-payment?transactionId=${transactionID}`,
    errorMessage: (error: any) => error?.response?.data?.message,
    onSuccessCallback: () => {
      createAppointment();
    },
  });
  console.log(selectedDate);
  const handleAppointmentBooking = () => {
    const [startTime] = timeSlot.split("-").map((part: string) => part.trim());

    const formData = {
      appointmentDateTime: combineDateAndTimeToISO(selectedDate, startTime),
      currency: "NGN",
      patientEmail: userObject?.email,
      patientName: userObject?.username,
      doctorName: doctorData?.data?.firstname,
      doctorPricing: doctorData?.data?.pricing,
      // narration: "string",
      narration: `Payment for appointment with Dr" + ${doctorData?.data?.firstname} + "for" + ${userObject?.username}`,
      type: "APPOINTMENT",
      paymentMethod: "flutterwave",
    };

    verifyPaymentMutation.mutate(formData);
  };

  return (
    <div className="flex justify-center items-center px-4 flex-col bg-white rounded-lg shadow-md w-full lg:max-w-[454px] pt-14">
      <div className="">
        <img src={mark} />
      </div>

      <Text as="p" className="py-4 text-gray12 font-semibold">
        Payment Successful
      </Text>
      <Text as="p" weight="regular" className=" text-gray11" align="center">
        Your payment for an appointment has been confirmed proceed to the
        appointments page to see your booking
      </Text>

      <Box className="mt-4 w-full">
        <Flex justify="between" className="mb-4">
          <Text as="p" weight="regular" size="3" className="text-gray11">
            Transaction Date
          </Text>
          <Text as="p" weight="medium" size="3" className="text-gray12">
            {format(parseISO(selectedDate), "d MMMM yyyy")}
          </Text>
        </Flex>

        <Flex justify="between" className="mb-4">
          <Text as="p" weight="regular" size="3" className="text-gray11">
            Appointment Fee
          </Text>
          <Text as="p" weight="medium" size="3" className="text-gray12">
            NGN {serviceFee}
          </Text>
        </Flex>

        <Flex justify="between" className="mb-4">
          <Text as="p" weight="regular" size="3" className="text-gray11">
            Status
          </Text>
          <Badge
            variant="solid"
            className={`font-medium text-xs bg-suc_alpha_3 text-suc_alpha_11`}
            size="1"
          >
            Success
          </Badge>
        </Flex>
      </Box>

      <Button
        onClick={handleAppointmentBooking}
        color="grass"
        size="2"
        className=" text-white mt-4 mb-8 w-full cursor-pointer"
        loading={verifyPaymentMutation.isPending}
      >
        Create Appointment
      </Button>
    </div>
  );
};

export { PaymentConfirmationModal };
