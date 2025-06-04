import { Callout, Text } from "@radix-ui/themes";
import emptyState from "../../assets/emptyState01.svg";
import { useAppSelector } from "../../lib/hook";
import { RootState } from "../../lib/store";

const EmptyAppointment = () => {
  const { userType } = useAppSelector((state: RootState) => state.auth);

  return (
    <div className="flex items-center flex-col">
      <img src={emptyState} alt="emptyState" />
      <Text as="p" weight="medium" className="text-gray12 text-xl pt-5 pb-1">
        You have no appointments
      </Text>
      <Text
        as="p"
        weight="regular"
        className="text-gray11 text-xl w-full max-w-[392px] mx-auto text-center"
      >
        {userType === "patient"
          ? "When you schedule an appointment it would show here"
          : "Your appointment history will show here when you have a booking"}

        {userType === "doctor" && (
          <Callout.Root
            style={{
              backgroundColor: "rgba(0, 71, 241, 0.07)",
            }}
            className="mt-5"
          >
            <Callout.Icon></Callout.Icon>
            <Callout.Text className="text-grass12 whitespace-nowrap text-xs ">
              Post your profile link on social media to secure more bookings!
            </Callout.Text>
          </Callout.Root>
        )}
      </Text>
    </div>
  );
};

export { EmptyAppointment };
