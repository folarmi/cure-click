import { Button } from "@radix-ui/themes";
import infoIcon from "../../assets/infoIcon.svg";

type Prop = {
  toggleModal: () => void;
  toggleReversalForm: () => void;
};

const ConfirmPaymentReversal = ({ toggleModal, toggleReversalForm }: Prop) => {
  return (
    <div className="bg-white rounded-lg p-6 flex flex-col items-center justify-center w-[454px]">
      <div className="flex items-center justify-center">
        <img src={infoIcon} className="w-10 h-10" />
      </div>

      <p className="pt-4 font-semibold text-lg text-gray_12">
        Request payment Reversal?
      </p>
      <p className="pb-1 font-normal text-base text-gray_11 w-[406px] text-center">
        Are you sure you want to request a reversal for this transaction?
      </p>

      <div className="flex items-center mt-4 mb-6">
        <Button
          onClick={toggleModal}
          size="3"
          style={{
            border: "1px solid #8B8D98",
          }}
          className="font-medium text-neutral_9 bg-white  text-base mr-2"
        >
          Cancel
        </Button>
        <Button
          onClick={toggleReversalForm}
          variant="solid"
          size="3"
          className="font-medium text-white text-base bg-grass_9 whitespace-nowrap"
        >
          Continue with Request
        </Button>
      </div>
    </div>
  );
};

export { ConfirmPaymentReversal };
