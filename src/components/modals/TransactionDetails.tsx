import { Badge, Button, Flex, Text } from "@radix-ui/themes";
import { BiX } from "react-icons/bi";
import { useGetData } from "../../lib/apiCalls";
import { Loader } from "../ui/Loader";
import { format } from "date-fns";
import { capitalize } from "../../utils/util";

type Prop = {
  toggleModal: () => void;
  toggleConfirmReversal: () => void;
  selectedTransaction: string;
};

const TransactionDetails = ({
  toggleModal,
  toggleConfirmReversal,
  selectedTransaction,
}: Prop) => {
  const {
    data: singleTransactionsData,
    isLoading: singleTransactionsDataIsLoading,
  } = useGetData({
    url: `payment/api/transactions?transactionReference=${selectedTransaction}`,
    queryKey: ["GetSingleTransactions"],
  });

  const transactionDetails = singleTransactionsData?.data?.content[0];

  if (singleTransactionsDataIsLoading) {
    return <Loader />;
  }

  return (
    <>
      <div className="bg-white w-auto md:w-[522px] p-4 rounded-lg">
        <Flex justify="between" align="center">
          <Text size="4" className="text-gray12 font-semibold">
            Transaction Details
          </Text>
          <BiX className="w-6 h-6 cursor-pointer" onClick={toggleModal} />
        </Flex>

        <Flex
          align="center"
          justify="between"
          className="mt-4 bg-iris2 py-2 px-4 rounded-lg"
        >
          <Text as="p" size="3" weight="medium" className="text-iris12">
            {transactionDetails?.narration}
          </Text>
          <Text as="p" size="3" weight="medium" className="text-tomato9">
            -{transactionDetails?.amount}
          </Text>
        </Flex>

        <Flex align="center" justify="between" className="mt-4">
          <Text as="p" size="3" weight="regular" className="text-gray11">
            Transaction Date
          </Text>
          <Text as="p" size="3" weight="medium" className="text-gray12">
            {transactionDetails?.datePaid
              ? format(
                  new Date(transactionDetails.datePaid),
                  "MMMM dd, yyyy 'at' hh:mm a"
                )
              : ""}
          </Text>
        </Flex>

        <Flex align="center" justify="between" className="mt-4">
          <Text as="p" size="3" weight="regular" className="text-gray11">
            Payment Gateway
          </Text>
          <Text as="p" size="3" weight="medium" className="text-gray12">
            {capitalize(transactionDetails?.paymentMethod) || "N/A"}
          </Text>
        </Flex>

        <Flex align="center" justify="between" className="mt-4">
          <Text as="p" size="3" weight="regular" className="text-gray11">
            Amount Paid
          </Text>
          <Text as="p" size="3" weight="medium" className="text-gray11">
            {transactionDetails?.amount}
          </Text>
        </Flex>

        <Flex align="center" justify="between" className="mt-3">
          <Text as="p" size="3" weight="regular" className="text-gray11">
            Status
          </Text>
          <Badge className="bg-greenA3 text-greenA11 font-medium" size="3">
            {transactionDetails?.status}
          </Badge>
        </Flex>

        <Flex align="center" justify="between" className="mt-4">
          <Text as="p" size="3" weight="regular" className="text-gray11">
            Reference ID
          </Text>
          <Text className="uppercase text-gray11 font-medium" size="3">
            {transactionDetails?.transactionReference || "N/A"}
          </Text>
        </Flex>
        {/* </Box> */}

        {transactionDetails?.status === "PAID" && (
          <Button
            // variant="surface"
            onClick={toggleConfirmReversal}
            className="font-medium text-base text-neutral_11 my-4 rounded-md w-full"
            style={{
              border: "1px solid rgba(0, 6, 46, 0.2)",
              backgroundColor: "white",
            }}
          >
            Request reversal
          </Button>
        )}
      </div>
    </>
  );
};

export { TransactionDetails };
