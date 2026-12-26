import { ArrowRight, Link, Trash } from "lucide-react"
import type { BookmarkKeys } from "../utils/types"

interface CardProps {
    bookmark: BookmarkKeys
    getNavigate: (u: string) => void
    getCopy: (u: string) => void
}

const Card = ({ bookmark, getNavigate, getCopy }: CardProps) => {

    return (
        <div className="shadow-card rounded-lg border border-gray-200 p-4 flex gap-4 w-full md:max-w-[48%] lg:max-w-[32%]">
            {/* image and category */}
            <div className="relative">
                <img className="w-32 h-full object-cover rounded-lg" src={`https://ui-avatars.com/api/?name=${bookmark.title}&length=1&background=d1d5dc&color=6a7282`}
                    alt="" />
                {/* <p className="absolute top-3 right-3 text-gray-300 bg-gray-400/30 rounded-lg px-2 py-1 text-[10px]">{bookmark.category}</p> */}
            </div>
            <div className="flex flex-col gap-4">
                {/* title and description */}
                <div className="flex-1">
                    <p className="font-semibold text-base leading-5">{bookmark.title}</p>
                    <p className="text-gray-400 text-xs mt-2">{bookmark.description}</p>
                </div>
                {/* buttons */}
                <div className=" flex gap-2 text-gray-400 mt-2">
                    <button><Trash size={34} className="button" /></button>
                    <button><Link size={34} className="button" onClick={() => getCopy(bookmark.url)} /></button>
                    <button><ArrowRight size={34} className="button" onClick={() => getNavigate(bookmark.url)} /></button>
                </div>
            </div>
        </div>
    )
}

export default Card