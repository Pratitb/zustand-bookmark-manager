import { create } from "zustand";
import type { BookmarkKeys } from "../utils/types";

interface BookmarkStoreStates {
    bookmarks: BookmarkKeys[]
    isLoading: boolean
    error: string
    fetchBookmarks: () => void
    addBookmark: (bookmark: BookmarkKeys) => void
    deleteBookmark: (id: string) => void
    updateBookmark: (bookmark: BookmarkKeys) => void
}

export const useBookmarkStore = create<BookmarkStoreStates>()((set) => ({
    bookmarks: [],
    isLoading: false,
    error: '',

    fetchBookmarks: async () => {
        try {
            set({ isLoading: true, error: '' })
            const pickBookmarks = await fetch('http://localhost:3001/bookmarks')
            if (!pickBookmarks.ok) throw new Error('fetch failed')

            const data = await pickBookmarks.json()
            set({ bookmarks: data })
        }
        catch (error) {
            console.log(error)
            if (error instanceof Error) {
                set({ error: error.message })
            }
            else {
                set({ error: 'something went wrong' })
            }
        }
        finally {
            set({ isLoading: false })
        }
    },
    addBookmark: async (bookmark: BookmarkKeys) => {
        try {
            set({ isLoading: true, error: '' })
            const pickBookmarks = await fetch('http://localhost:3001/bookmarks', { method: 'POST', headers: { "Content-Type": "application/json" }, body: JSON.stringify(bookmark) })
            if (!pickBookmarks.ok) throw new Error('fetch failed')

            const data = await pickBookmarks.json()
            set((state) => ({ bookmarks: [...state.bookmarks, data] }))
        }
        catch (error) {
            console.log(error)
            if (error instanceof Error) {
                set({ error: error.message })
            }
            else {
                set({ error: 'something went wrong' })
            }
        }
        finally {
            set({ isLoading: false })
        }
    },
    deleteBookmark: async (bookmarkId: string) => {
        try {
            set({ isLoading: true, error: '' })
            const pickBookmark = await fetch(`http://localhost:3001/bookmarks/${bookmarkId}`, { method: 'DELETE' })
            if (!pickBookmark.ok) throw new Error('delete failed')

            set((state) => ({ bookmarks: state.bookmarks.filter(b => b.id !== +bookmarkId) }))
        }
        catch (error) {
            console.log(error)
            if (error instanceof Error) {
                set({ error: error.message })
            }
            else {
                set({ error: 'something went wrong' })
            }
        }
        finally {
            set({ isLoading: false })
        }
    },
    updateBookmark: async (bookmark: BookmarkKeys) => {
        try {
            set({ isLoading: true, error: '' })
            const fetchBookmark = await fetch(`http://localhost:3001/bookmarks/${bookmark.id}`, { method: 'PATCH', headers: { "Content-Type": "application/json" }, body: JSON.stringify(bookmark) })
            if (!fetchBookmark.ok) throw new Error('bookmark not found')
            set((state) => ({ bookmarks: state.bookmarks.map(b => b.id === bookmark.id ? { ...b, ...bookmark } : b) }))
        }
        catch (error) {
            console.log(error)
            if (error instanceof Error) {
                set({ error: error.message })
            }
            else {
                set({ error: 'something went wrong' })
            }
        }
        finally {
            set({ isLoading: false })
        }
    },
}))