
interface SearchProps {
    getValue: string
    getActionFn: (search: React.ChangeEvent<HTMLInputElement>) => void
}
const Search = ({ getValue, getActionFn }: SearchProps) => {
    return (
        <div className="">
            <input type="text" name="bookmark-search" id="header-search" value={getValue} placeholder='search bookmark name...' onChange={getActionFn} className="border border-gray-300 text-gray-500 text-sm rounded-lg w-full focus:outline-none px-2 py-2" />
        </div>
    )
}

export default Search