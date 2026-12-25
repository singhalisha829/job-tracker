import { Suspense } from "react";

// params is only known at request time, so it is awaited inside a Suspense boundary
async function ApplicationDetails({params}:{params: Promise<{id:string}>}){
    const { id } = await params;
    return <h1>Applications-{id}</h1>;
}

export default function SelectedApplicationPage({params}:{params: Promise<{id:string}>}){
    return(
        <div>
            <Suspense fallback={<p>Loading...</p>}>
                <ApplicationDetails params={params}/>
            </Suspense>
        </div>
    )
}
