import { useState } from "react";
import { SearchInput } from "../../components/ui/SearchInput";
import { mockMedications } from "../../utils/data";

const Labs = () => {
  const [filteredLabs, setFilteredLabs] = useState<string[]>([]);
  return (
    <div>
      <SearchInput
        data={mockMedications}
        onResults={setFilteredLabs}
        placeholder="Search for Labs..."
      />

      {filteredLabs?.length > 0 && (
        <div className="mt-4 border border-gray-200 rounded p-2 space-y-2">
          {filteredLabs.map((med) => (
            <div
              key={med}
              //   onClick={() => handleMedicationSelect(med)}
              className="cursor-pointer hover:bg-gray-100 p-2 rounded"
            >
              {med}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export { Labs };
