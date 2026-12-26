
interface SearchProps {
    getValue: string
    getActionFn: (search: React.ChangeEvent<HTMLInputElement>) => void
}
const Search = ({ getValue, getActionFn }: SearchProps) => {
    return (
        <div className="flex-1">
            <input type="text" name="bookmark-search" id="header-search" value={getValue} placeholder='search...' onChange={getActionFn} className="search" />
        </div>
    )
}

export default Search