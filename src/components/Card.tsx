import { ArrowRight, Link, Trash } from "lucide-react"
import type { BookmarkKeys } from "../utils/types"

interface CardProps {
    bookmark: BookmarkKeys
    getNavigate: (u: string) => void
    getCopy: (u: string) => void
    getDelete: (id: string) => void
}

const Card = ({ bookmark, getNavigate, getCopy, getDelete }: CardProps) => {

    return (
        <div className="shadow-card rounded-lg border border-gray-200 p-4 flex gap-4 w-full md:max-w-[48%] lg:max-w-[32%]">
            {/* image and category */}
            <div className="relative">
                <img className="w-24 h-full object-cover rounded-lg"
                    src={`https://ui-avatars.com/api/?name=${bookmark.title}&length=1&background=101828&color=6a7282`} alt=""
                />
            </div>
            <div className="flex flex-col gap-4">
                {/* title and description */}
                <div className="flex-1">
                    <p className="font-semibold text-base leading-5 capitalize">{bookmark.title}</p>
                    <p className="text-gray-500 text-xs mt-1">{bookmark.description}</p>
                    <p className="bg-gray-200/60 rounded-2xl text-xs text-gray-400 w-fit px-4 py-1.25 mt-2 capitalize">{bookmark.category}</p>
                </div>
                {/* buttons */}
                <div className=" flex gap-2 text-gray-400 mt-2">
                    <button><Trash size={34} className="button" onClick={() => getDelete(bookmark.id)} /></button>
                    <button><Link size={34} className="button" onClick={() => getCopy(bookmark.url)} /></button>
                    <button><ArrowRight size={34} className="button" onClick={() => getNavigate(bookmark.url)} /></button>
                </div>
            </div>
        </div>
    )
}

export default Card