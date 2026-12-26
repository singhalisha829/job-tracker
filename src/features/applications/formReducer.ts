import type { Status } from "./types";

export type FormValues = {
    company: string;
    role: string;
    location: string;
    status: Status;
    minimumSalary: string;
    maximumSalary: string;
    jobUrl: string;
    contactName: string;
    contactEmail: string;
}

export const emptyValues: FormValues ={
    company:'',
    role:'',
    location:'',
    status:'saved',
    jobUrl:'',
    minimumSalary:'',
    maximumSalary:'',
    contactName:'',
    contactEmail:''
};

type Errors = Partial<Record<keyof FormValues, string>>;

export type State = {step:number, values: FormValues; errors: Errors};

export type Action =
    | {type:"fieldChanged", field: keyof FormValues, value: string }
    | {type:"nextStep"}
    | {type:"previousStep"}
    | {type:"reset"};

export function createInitialState(values:FormValues): State{
    return { step:0, values: {...emptyValues,...values},errors:{}};
}

function validate(step: number,values:FormValues):Errors{
    const errors: Errors = {};

  if (step === 0) {
    if (!values.company.trim()) errors.company = "Company is required";
    if (!values.role.trim()) errors.role = "Role is required";
    if (values.jobUrl && !/^https?:\/\//.test(values.jobUrl)) {
      errors.jobUrl = "Start the link with http:// or https://";
    }
  }

  if (step === 1) {
    if (!values.contactName.trim()) errors.contactName = "Contact Name is required";
    if (values.contactEmail && !/^\S+@\S+\.\S+$/.test(values.contactEmail)) {
      errors.contactEmail = "Enter a valid email";
    }
  }

  return errors;
}

export function formReducer(state: State,action:Action):State{
    switch(action.type){
        case 'fieldChanged':
            return {
                ...state,
                values:{...state.values,[action.field]:action.value},
                errors:{...state.errors,[action.field]:undefined}
            };
        case 'nextStep': {
            const errors = validate(state.step,state.values);
            if(Object.keys(errors).length > 0) return {...state,errors};
             return { ...state, step: state.step + 1, errors: {} };
            }
        case "previousStep":
            return { ...state, step: state.step - 1, errors: {} };
        case "reset":
            return createInitialState(emptyValues);
        }
}