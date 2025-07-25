import { BiSearch } from "react-icons/bi";

type Prop = {
  placeholder?: string;
  className?: string;
  onChange?: () => void;
};

const SearchInput = ({ placeholder, className, onChange }: Prop) => {
  return (
    <div
      className={`flex items-center w-full p-2 bg-white shadow-subtle border border-soft_stroke_500 rounded-lg ${className}`}
    >
      <BiSearch className="w-5 h-5 text-text_soft_400" />
      <input
        type="text"
        placeholder={placeholder}
        onChange={onChange}
        className="ml-2 w-full text-sm bg-transparent text-gray-500 placeholder-gray-400 focus:outline-none placeholder:text-text_soft_400"
      />
    </div>
  );
};

export { SearchInput };
