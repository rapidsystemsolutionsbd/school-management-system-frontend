import { IStudentFilter, ReusableFilter } from "@/components/common/filter/ReusableFilter";
import { useState } from "react";
import { FeeCollection } from "./FeeCollection";

const SectionWiseFeeCollection = () => {
    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleSearch = async (_values: IStudentFilter) => {
        setIsSearching(true);
        setHasSearched(false);

        try {
            // TODO: Replace with RTK Query student search.
            // setStudents(initialFeeSubHeadRemovals);
            setHasSearched(true);
        } catch (error) {
            console.error("Failed to load students:", error);
        } finally {
            setIsSearching(false);
        }
    };

    return (
        <div>
            <ReusableFilter fields={["section", "students"]}
                onSearch={handleSearch}
                isSearching={isSearching} />

            {hasSearched && (
                <div className="mt-4">
                    <FeeCollection />
                </div>
            )}
        </div>
    );
};

export default SectionWiseFeeCollection;