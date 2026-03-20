// src/hooks/usePersons.js
import { useState, useEffect, useCallback, useRef } from "react";
import { api } from "../api/persons";

export function usePersons() {
  const [persons, setPersons]   = useState([]);
  const [stats,   setStats]     = useState(null);
  const [total,   setTotal]     = useState(0);
  const [pages,   setPages]     = useState(1);
  const [loading, setLoading]   = useState(false);
  const [error,   setError]     = useState(null);

  const [query,   setQuery]     = useState("");
  const [sort,    setSort]      = useState("person_id");
  const [order,   setOrder]     = useState("asc");
  const [page,    setPage]      = useState(1);

  const debounceRef = useRef(null);

  const fetchPersons = useCallback(async (q, s, o, p) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.list({ q, sort: s, order: o, page: p, limit: 15 });
      setPersons(res.data);
      setTotal(res.total);
      setPages(res.pages);
      setStats(res.stats);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounce search
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchPersons(query, sort, order, page);
    }, 250);
    return () => clearTimeout(debounceRef.current);
  }, [query, sort, order, page, fetchPersons]);

  const refresh = () => fetchPersons(query, sort, order, page);

  const toggleSort = (col) => {
    if (sort === col) {
      setOrder(o => o === "asc" ? "desc" : "asc");
    } else {
      setSort(col);
      setOrder("asc");
    }
    setPage(1);
  };

  const create = async (body) => { await api.create(body); refresh(); };
  const update = async (id, body) => { await api.update(id, body); refresh(); };
  const remove = async (id) => { await api.delete(id); refresh(); };
  const addRandom = async () => { await api.random(); refresh(); };

  return {
    persons, stats, total, pages, loading, error,
    query, setQuery, sort, order, toggleSort,
    page, setPage,
    create, update, remove, addRandom, refresh,
  };
}
