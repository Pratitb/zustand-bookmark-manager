import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Search from './components/Search'
import { useBookmarkStore } from './store/bookmarkStore'
import Card from './components/Card'
import Dropdown from './components/Dropdown'
import type { DropdownOpt } from './utils/types'
import { Plus } from 'lucide-react'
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

  return (
    <main>
      <div className='container'>
        <Header />
        <div className='flex gap-4 mt-4'>
          <Search getActionFn={handleSearch} getValue={query} />
          <Dropdown opts={categories} selectedcategory={category} getSelectedClick={handleOptions} getOptionsVisible={options} getOptionClick={handleOption} />
        </div>
        <div className='flex flex-col gap-4 mt-4'>
          {filterBookmarks().map(b => <Card key={b.id} bookmark={b} />)}
        </div>
        {/* <Overlay>
          <AddBookmark />
        </Overlay> */}
        <button className='bg-gray-900 rounded-lg fixed bottom-5 right-5 p-3 cursor-pointer'><Plus size={20} color='#d3d5d9' /></button>
      </div>
    </main>
  )
}

export default App
