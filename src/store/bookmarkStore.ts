import { create } from "zustand";
import type { BookmarkKeys } from "../utils/types";
import { persist } from "zustand/middleware";

interface BookmarkStoreStates {
    bookmarks: BookmarkKeys[]
    isLoading: boolean
    error: string
    // fetchBookmarks: () => void
    addBookmark: (bookmark: BookmarkKeys) => void
    deleteBookmark: (id: string) => void
    // updateBookmark: (bookmark: BookmarkKeys) => void
}

export const useBookmarkStore = create<BookmarkStoreStates>()(persist((set) => ({
    bookmarks: [],
    isLoading: false,
    error: '',

    addBookmark: (bookmark) => set((state) => ({ bookmarks: [...state.bookmarks, bookmark] })),
    deleteBookmark: (id) => set((state) => ({ bookmarks: state.bookmarks.filter(b => b.id !== id) })),

}),
    {
        name: 'bookmarks',
        partialize: (state) => ({
            bookmarks: state.bookmarks
        }),
    }
))