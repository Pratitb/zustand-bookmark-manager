import { Plus } from "lucide-react"

interface HeaderProps {
    getOverlay: () => void
}

const Header = ({ getOverlay }: HeaderProps) => {
    return (
        <div className="flex justify-between items-center">
            <p className="text-xl capitalize font-semibold">bookmark manager</p>
            <button className='addBtn' onClick={getOverlay}><Plus size={20} color='#474747' /></button>

        </div>
    )
}

export default Header