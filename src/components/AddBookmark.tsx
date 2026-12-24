import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { z } from 'zod'
import FormInput from "./FormInput"
import { useBookmarkStore } from "../store/bookmarkStore"
import Dropdown from "./Dropdown"
import type { DropdownOpt } from "../utils/types"
import { useState } from "react"

const categories: DropdownOpt[] = [
    { label: 'Development', value: 'development' },
    { label: 'Design', value: 'design' },
    { label: 'Productivity', value: 'productivity' },
    { label: 'Learning', value: 'learning' },
    { label: 'Entertainment', value: 'entertainment' }
]

const addBookmarkSchema = z.object({
    title: z.string().min(3, { error: 'Title should be atleast 3 characters' }),
    description: z.string().min(12, { error: 'Describe the use or purpose' }),
    url: z.url({ error: 'url cannot be empty' }),
    category: z.enum(categories.map(category => category.value))
})
export type FormData = z.infer<typeof addBookmarkSchema>

// *********************************
const AddBookmark = () => {
    const [options, setOptions] = useState(false)

    const addBookmark = useBookmarkStore(state => state.addBookmark)
    const { register, control, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(addBookmarkSchema),
        defaultValues: {
            title: '',
            description: '',
            url: '',
            category: 'all'
        }
    })

    const onSubmit = (data: FormData) => {
        console.log(data, 'data')
        const finalBookmark = {
            ...data,
            id: crypto.randomUUID(),
            createdAt: new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "2-digit"
            })
        }
        addBookmark(finalBookmark)
        reset()
    }

    const handleOptions = () => {
        setOptions(!options)
    }

    return (
        <div className="bg-gray-300 w-full rounded-lg p-6">
            <form onSubmit={handleSubmit(
                onSubmit,
                (errors) => console.log("VALIDATION ERRORS:", errors)
            )} className="flex flex-col gap-4">
                <p className="capitalize font-semibold text-xl">add a new bookmark</p>
                <div className="flex flex-col gap-4">
                    <FormInput inputId="add-title" inputLabel="title" inputType="text" getRegister={register} error={errors.title?.message} />
                    <FormInput inputId="add-desc" inputLabel="description" inputType="text" getRegister={register} error={errors.description?.message} />
                    <FormInput inputId="add-url" inputLabel="url" inputType="url" getRegister={register} error={errors.url?.message} />
                    <Controller name="category" control={control} render={(props) => {
                        const field = props.field
                        const handleOption = (value: string) => {
                            field.onChange(value)
                            setOptions(false)
                        }
                        return (
                            <div className="flex">
                                <p className="inputLabel">category</p>
                                <Dropdown opts={categories} selectedcategory={field.value} getOptionClick={handleOption} getSelectedClick={handleOptions} getOptionsVisible={options} />
                            </div>
                        )
                    }}>
                    </Controller>
                </div>
                <button type="submit" className="bg-gray-900 rounded-lg text-gray-400 py-2 mt-4 cursor-pointer">add bookmark</button>
            </form>
        </div>
    )
}

export default AddBookmark