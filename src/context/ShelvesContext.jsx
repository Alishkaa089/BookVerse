import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createShelf as apiCreateShelf,
  updateShelf as apiUpdateShelf,
  deleteShelf as apiDeleteShelf,
  addBookToShelf as apiAddBookToShelf,
  removeBookFromShelf as apiRemoveBookFromShelf,
} from "../api/shelves";
import { getMyShelves } from "../api/users";

const ShelvesContext = createContext(null);

export function ShelvesProvider({ children }) {
  const [shelves, setShelves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchShelves = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMyShelves();
      setShelves(data);
    } catch (err) {
      setError(err.message || "Failed to load shelves");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchShelves();
  }, [fetchShelves]);

  const createShelf = useCallback(
    async (payload) => {
      const shelf = await apiCreateShelf(payload);
      setShelves((prev) => [...prev, shelf]);
      return shelf;
    },
    []
  );

  const updateShelf = useCallback(async (id, payload) => {
    const updated = await apiUpdateShelf(id, payload);
    setShelves((prev) =>
      prev.map((shelf) => (shelf.id === id ? updated : shelf))
    );
    return updated;
  }, []);

  const deleteShelf = useCallback(async (id) => {
    await apiDeleteShelf(id);
    setShelves((prev) => prev.filter((shelf) => shelf.id !== id));
  }, []);

  const addBookToShelf = useCallback(async (shelfId, book) => {
    const updated = await apiAddBookToShelf(shelfId, book);
    setShelves((prev) =>
      prev.map((shelf) => (shelf.id === shelfId ? updated : shelf))
    );
    return updated;
  }, []);

  const removeBookFromShelf = useCallback(async (shelfId, bookId) => {
    const updated = await apiRemoveBookFromShelf(shelfId, bookId);
    setShelves((prev) =>
      prev.map((shelf) => (shelf.id === shelfId ? updated : shelf))
    );
    return updated;
  }, []);

  const value = useMemo(
    () => ({
      shelves,
      loading,
      error,
      refreshShelves: fetchShelves,
      createShelf,
      updateShelf,
      deleteShelf,
      addBookToShelf,
      removeBookFromShelf,
    }),
    [
      shelves,
      loading,
      error,
      fetchShelves,
      createShelf,
      updateShelf,
      deleteShelf,
      addBookToShelf,
      removeBookFromShelf,
    ]
  );

  return (
    <ShelvesContext.Provider value={value}>{children}</ShelvesContext.Provider>
  );
}

export function useShelves() {
  const ctx = useContext(ShelvesContext);
  if (!ctx) {
    throw new Error("useShelves must be used inside ShelvesProvider");
  }
  return ctx;
}


