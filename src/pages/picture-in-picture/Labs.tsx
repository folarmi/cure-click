import { useState } from "react";
import { SearchInput } from "../../components/ui/SearchInput";
import { useGetData } from "../../lib/apiCalls";
import { MedicationType } from "../../utils/types";
import { Loader } from "../../components/ui/Loader";

const Labs = () => {
  const { data: medicationsData, isLoading: medicationsDataIsLoading } =
    useGetData({
      url: `appointment/api/medications/not-paginated`,
      queryKey: ["GetMedications"],
    });
  const medicationName = medicationsData?.data?.content.map(
    (med: MedicationType) => med?.name
  );

  const [filteredLabs, setFilteredLabs] = useState<string[]>([]);
  return (
    <>
      {medicationsDataIsLoading ? (
        <Loader />
      ) : (
        <div>
          <SearchInput
            data={medicationName}
            onResults={setFilteredLabs}
            placeholder="Search for Labs..."
          />

          {filteredLabs?.length > 0 && (
            <div className="mt-4 border border-gray-200 rounded p-2 space-y-2">
              {filteredLabs.map((med) => (
                <div
                  key={med}
                  // onClick={() => handleMedicationSelect(med)}
                  className="cursor-pointer hover:bg-gray-100 p-2 rounded"
                >
                  {med}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export { Labs };
