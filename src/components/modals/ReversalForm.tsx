import { Box, Button, Flex, Text } from "@radix-ui/themes";
import { BiX } from "react-icons/bi";
import { CustomRadioGroup } from "../CustomRadioGroup";
import { useState } from "react";
import { transactionsReasonsForCancelling } from "../../utils/data";
import { CustomTextarea } from "../ui/CustomTextArea";
import { useForm } from "react-hook-form";

type Prop = {
  toggleModal: () => void;
};

const ReversalForm = ({ toggleModal }: Prop) => {
  const { control } = useForm();
  const [selectedReason, setSelectedReason] = useState("");

  return (
    <div className="rounded-lg p-4 bg-white w-auto md:w-[522px] overflow-scroll h-[700px]">
      <Flex justify="between" align="center" className="mb-4">
        <Box>
          <Text as="p" className="font-semibold text-gray12" size="4">
            Request Reversal Form
          </Text>
          <Text as="p" weight="regular" className="text-gray11 pt-1" size="3">
            Select the reason for the reversal
          </Text>
        </Box>
        <BiX onClick={toggleModal} className="cursor-pointer w-6 h-6" />
      </Flex>

      <Box className="mt-4">
        <Text as="p" size="4" className="font-semibold text-gray12">
          Reason for Reversal
        </Text>

        <div className="mt-4">
          <CustomRadioGroup
            options={transactionsReasonsForCancelling}
            value={selectedReason}
            onValueChange={setSelectedReason}
            name="gender"
          />
        </div>

        {selectedReason === "Other Reasons" && (
          <CustomTextarea
            label="Input Reason*"
            className="mt-2"
            placeholder="Input your Reasons"
            control={control}
            name="reason"
          />
        )}

        <Flex align="center" justify="between" mt="4" mb="4">
          <Button
            size="3"
            style={{
              border: "1px solid #8B8D98",
            }}
            onClick={toggleModal}
            className="font-medium text-neutral_9 bg-white  text-base w-1/2 mr-2"
          >
            Cancel
          </Button>
          <Button
            variant="solid"
            size="3"
            className="font-medium text-white text-base bg-grass_9 w-1/2"
          >
            Submit Request
          </Button>
        </Flex>
      </Box>
    </div>
  );
};

export { ReversalForm };
