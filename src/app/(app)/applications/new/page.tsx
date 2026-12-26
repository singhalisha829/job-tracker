'use client';
import { ApplicationForm } from "@/features/applications/components/ApplicationForm";
import { emptyValues } from "@/features/applications/formReducer"
import useLocalStorage from "@/hooks/useLocalStorage"

export default function NewApplicationPage(){
    const [draft, setDraft, isLoaded] = useLocalStorage("application-draft",emptyValues);

    if(!isLoaded) return <p>Loading...</p>
    return(
        <div>
            <h1 className="text-2xl font-bold mb-4">Add Application</h1>
            <ApplicationForm initialValues={draft} onValuesChange={setDraft} />
        </div>
    )
}