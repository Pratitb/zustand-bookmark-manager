import { ChevronDown, ChevronUp } from 'lucide-react'
import type { DropdownOpt } from '../utils/types'
interface DropdownProps {
    selectedcategory: string
    opts: DropdownOpt[]
    getSelectedClick: () => void
    getOptionsVisible: boolean
    getOptionClick: (o: string) => void
}
const Dropdown = ({ selectedcategory, opts, getSelectedClick, getOptionsVisible, getOptionClick }: DropdownProps) => {
    return (
        <div className='flex-1 border border-gray-300 rounded-lg relative text-gray-500'>
            <div className={`flex h-full justify-between items-center cursor-pointer py-1 px-3`} onClick={getSelectedClick}>
                <p className='capitalize text-sm'>{selectedcategory}</p>
                {getOptionsVisible ? <ChevronUp /> : <ChevronDown />}
            </div>
            <div className={`absolute top-10 border border-gray-300 rounded-lg w-full cursor-pointer bg-gray-50 py-2 px-2 ${getOptionsVisible ? 'visible' : 'hidden'}`}>
                {opts?.map(o => <p key={o.value} className='hover:bg-gray-300 hover:text-gray-700 hover:font-semibold py-2 px-2 rounded-lg capitalize text-gray-400 text-sm' onClick={() => getOptionClick(o.label)}>{o.label}</p>)}
            </div>
        </div>
    )
}

export default Dropdown