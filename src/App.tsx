import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Search from './components/Search'
import { useBookmarkStore } from './store/bookmarkStore'
import Card from './components/Card'
import Dropdown from './components/Dropdown'
import type { DropdownOpt } from './utils/types'
import { CircleCheck, Link, Plus } from 'lucide-react'
import Overlay from './components/Overlay'
import AddBookmark from './components/AddBookmark'

const App = () => {

  const categories: DropdownOpt[] = [
    { label: 'All', value: 'all' },
    { label: 'Development', value: 'development' },
    { label: 'Design', value: 'design' },
    { label: 'Productivity', value: 'productivity' },
    { label: 'Learning', value: 'learning' },
    { label: 'Entertainment', value: 'entertainment' }
  ]

  const fetchBookmarks = useBookmarkStore(state => state.fetchBookmarks)
  const bookmarks = useBookmarkStore(state => state.bookmarks)

  // STATES ******************
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [options, setOptions] = useState(false)
  const [overlay, setOverlay] = useState(false)
  const [success, setSuccess] = useState(false)
  const [copied, setCopied] = useState(false)

  // HOOKS ************
  useEffect(() => {
    fetchBookmarks()
  }, [fetchBookmarks])

  // FUNCTIONS ******************
  const handleSearch = (search: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(search.target.value)
  }

  const handleOptions = () => {
    setOptions(!options)
  }

  const handleOption = (opt: string) => {
    setCategory(opt)
    setOptions(false)
  }

  const filterBookmarks = () => {
    let bookmarksCopy = [...bookmarks]
    // search
    if (query) {
      bookmarksCopy = bookmarksCopy.filter(bc => bc.title.toLowerCase().includes(query.toLowerCase()))
    }

    // category
    if (category !== 'all') {
      bookmarksCopy = bookmarksCopy.filter(bc => bc.category.toLowerCase() === (category.toLowerCase()))
    }

    return bookmarksCopy

  }

  const openOverlay = () => {
    setOverlay(!overlay)
  }

  const handleOverlay = (overlay: React.MouseEvent<HTMLDivElement>) => {
    if (overlay.target === overlay.currentTarget) {
      setOverlay(false)
    }
    else {
      setOverlay(true)
    }
  }

  const handleSuccess = () => {
    setSuccess(true)
    setTimeout(() => {
      setSuccess(false)
    }, 3000);
  }

  const navigateToPage = (u: string) => {
    window.open(u, "_blank")
  }
  const handleCopy = async (u: string) => {
    await navigator.clipboard.writeText(u)
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
    }, 5000);
  }

  return (
    <main>
      <div className='container'>
        <Header />
        {/* ****************************************** */}
        <div className='flex gap-4 mt-4'>
          <Search getActionFn={handleSearch} getValue={query} />
          <Dropdown opts={categories} selectedcategory={category}
            getSelectedClick={handleOptions}
            getOptionsVisible={options}
            getOptionClick={handleOption}
          />
        </div>
        {/* ****************************************** */}
        <div className='flex flex-col md:flex-row md:flex-wrap gap-4 mt-4 max-h-[80vh] overflow-y-auto'>
          {filterBookmarks().map(b => <Card key={b.id} bookmark={b} getNavigate={navigateToPage} getCopy={handleCopy} />)}
        </div>
        {/* ****************************************** */}
        {overlay && <Overlay getAction={handleOverlay}>
          <AddBookmark getSuccess={handleSuccess} getOverlay={openOverlay} />
        </Overlay>}
        {/* ****************************************** */}
        <button className='addBtn' onClick={openOverlay}><Plus size={20} color='#d3d5d9' /></button>
        {success && <div className='fixed bottom-20 shadow-xl flex items-center gap-3 text-sm text-green-700 bg-green-100 rounded-lg pr-4 pl-3 py-2'>
          <CircleCheck />
          <p className='capitalize'>bookmark saved and added successfully</p>
        </div>}
        {/* ****************************************** */}
        {copied && <div className='fixed top-25 left-[50%] translate-[-50%] z-20 shadow-xl flex items-center gap-3 text-sm text-green-700 bg-green-100 rounded-lg pr-4 pl-3 py-2'>
          <Link />
          <p className='capitalize'>link copied</p>
        </div>}
      </div>
    </main>
  )
}

export default App
