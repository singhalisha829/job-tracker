interface StepperProps {
    steps: string[];
    currentStep: number;
}

export default function Stepper({steps,currentStep}:StepperProps) {
    return(
        <ol className="grid auto-cols-fr grid-flow-col gap-6">
            {steps.map((label,index)=>{
                const isReached = currentStep >= index;

                return(
                    <li 
                        key={label}
                        aria-current={index === currentStep ?"step":undefined}
                        className={`border-t-4 pt-2 text-sm font-bold
                            ${isReached?"border-indigo-700 text-indigo-700 dark:border-indigo-400 dark:text-indigo-400":
                                "border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-400"}`}
                    >
                        {index+1}. {label}
                    </li>
                )
            })}
        </ol>
    )
}

// grid-flow-col	grid-auto-flow: column	
// Places each new item in a new column, to the right. By default, a grid adds new rows, so the steps would stack vertically.

// auto-cols-fr	grid-auto-columns: minmax(0, 1fr)	
// Gives every one of those columns an equal share of the width.