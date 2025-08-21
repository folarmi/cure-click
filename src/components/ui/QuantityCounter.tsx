import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";

type QuantityCounterProps = {
  quantity: number;
  setQuantity: (value: number) => void;
  className?: string;
  showX?: boolean;
};

export const QuantityCounter = ({
  quantity,
  setQuantity,
  className = "",
  showX,
}: QuantityCounterProps) => {
  const decrement = () => {
    if (quantity > 0) setQuantity(quantity - 1);
  };

  const increment = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div
      className={`flex justify-between items-center gap-4 border rounded px-3 py-2 ${className}`}
    >
      <button
        type="button"
        onClick={decrement}
        className="text-xl font-bold hover:text-red-600"
      >
        <MinusIcon className="w-5 h-5" />
      </button>

      <span className="text-base font-medium">
        {showX ? `${quantity}x` : quantity}
      </span>

      <button
        type="button"
        onClick={increment}
        className="text-xl font-bold hover:text-green-600"
      >
        <PlusIcon className="w-5 h-5" />
      </button>
    </div>
  );
};
