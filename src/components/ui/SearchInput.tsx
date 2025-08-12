import { useState } from "react";
import { BiSearch } from "react-icons/bi";

type SearchInputProps = {
  placeholder?: string;
  className?: string;
  data: string[];
  onResults: (results: string[]) => void;
};

const SearchInput = ({
  placeholder,
  className,
  data,
  onResults,
}: SearchInputProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim() === "") {
      onResults([]);
    } else {
      const matches = data.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase())
      );
      onResults(matches);
    }
  };

  return (
    <div
      className={`flex items-center w-full p-2 bg-white shadow-subtle border border-soft_stroke_500 rounded-lg ${className}`}
    >
      <BiSearch className="w-5 h-5 text-text_soft_400" />
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={handleSearch}
        className="ml-2 w-full text-sm bg-transparent text-gray-500 placeholder-gray-400 focus:outline-none placeholder:text-text_soft_400"
      />
    </div>
  );
};

export { SearchInput };
