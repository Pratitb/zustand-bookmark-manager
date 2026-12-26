import type { UseFormRegister } from "react-hook-form"
import type { FormData } from "./AddBookmark"

interface FormInputProps {
    error?: string
    getRegister: UseFormRegister<FormData>
    inputId: string
    inputLabel: keyof FormData
    inputType: string
}

const FormInput = ({ error, getRegister, inputId, inputLabel, inputType }: FormInputProps) => {
    return (
        <div className="flex gap-2">
            <label htmlFor={inputId} className="inputLabel">{inputLabel}</label>
            <div className="w-full">
                <input type={inputType} id={inputId} autoComplete="off" className="input" {...getRegister(inputLabel)} />
                {error && <p className="text-red-600 text-xs">{error}</p>}
            </div>
        </div>
    )
}

export default FormInput