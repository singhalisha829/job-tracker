'use client';
import { useReducer, useEffect } from "react";
import { createInitialState, formReducer, FormValues } from "../formReducer";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import { STATUSES } from "../types";
import Stepper from "@/components/ui/Stepper";

const STEPS = ['Job','Contact','Review'];

const STATUS_OPTIONS = STATUSES.map((status)=>({
    label:status.charAt(0).toUpperCase() + status.slice(1),
    value:status
}));

const LABELS: Record<keyof FormValues, string> = {
    company: "Company",
    role: "Role",
    location: "Location",
    status: "Status",
    minimumSalary:"Minimum Salary",
    maximumSalary:"Maximum Salary",
    jobUrl: "Job link",
    contactName: "Contact name",
    contactEmail: "Contact email",
}

const STEP_FIELDS: (keyof FormValues)[][] = [
  ["company", "role", "location","status","minimumSalary","maximumSalary", "jobUrl"],
  ["contactName", "contactEmail"],
];

type Props = {
  initialValues: FormValues;
  onValuesChange: (values: FormValues) => void;
};

export function ApplicationForm({initialValues,onValuesChange}:Props){
    const [state, dispatch] = useReducer(formReducer,initialValues,createInitialState);
    const { step, values, errors } = state;
    const isReview = step === STEPS.length - 1;

    useEffect(() => {
    onValuesChange(values);
    }, [values, onValuesChange]);

    function handleSubmit(event: { preventDefault(): void }) {
        event.preventDefault();
        if (!isReview) {
        dispatch({ type: "nextStep" });
        return;
        }
        console.log("Submitted:", values);
        dispatch({ type: "reset" });
    }

    return(
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Stepper steps={STEPS} currentStep={step} />

            <Card className="space-y-4 md:grid grid-cols-2 gap-2">
            {!isReview && 
                STEP_FIELDS[step].map(field=>(
                    // the job link gets a row to itself
                    <div key={field} className={field === "jobUrl" ? "col-span-2" : ""}>
                        {field === "status" ? (
                            <Dropdown
                                label={LABELS[field]}
                                options={STATUS_OPTIONS}
                                error={errors[field]}
                                value={values[field]}
                                onChange={(value)=> dispatch({type:'fieldChanged',field,value})}
                            />
                        ) : (
                            <Input
                                label={LABELS[field]}
                                error={errors[field]}
                                value={values[field]}
                                onChange={(e)=> dispatch({type:'fieldChanged',field,value:e.target.value})}
                            />
                        )}
                    </div>
                ))
            }

            {isReview && (
                <dl className="col-span-2">
                    {STEP_FIELDS.flat().map((field)=>(
                        <div key={field} className="flex gap-2">
                        <dt className="font-bold">{LABELS[field]}:</dt>
                        <dd>{values[field] || "Not provided"}</dd>
                        </div>
                    ))}
                </dl>
            )}

        <div className="col-span-2 flex gap-2">
        {step > 0 && (
          <Button
            type="button"
            variant="secondary"
            onClick={() => dispatch({ type: "previousStep" })}
          >
            Back
          </Button>
        )}
        <Button type="submit">
          {isReview ? "Submit" : "Next"}
        </Button>
      </div></Card>

        </form>
    )
}