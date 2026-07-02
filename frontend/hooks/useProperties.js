"use client";
import { useState, useEffect, useCallback } from "react";
import { propertyService } from "../services/property.service";

export function useProperties(initialParams = {}) {
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });
  const [loading, setLoading] = useState(true);
  const [params, setParams] = useState(initialParams);

  const fetchData = useCallback(async (p) => {
    setLoading(true);
    try {
      const data = await propertyService.getAll(p);
      setProperties(data.rows);
      setPagination({
        page: data.page,
        totalPages: data.totalPages,
        total: data.total,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(params);
  }, []);

  const search = (newParams) => {
    const merged = { ...params, ...newParams, page: 1 };
    setParams(merged);
    fetchData(merged);
  };
  const changePage = (page) => {
    const merged = { ...params, page };
    setParams(merged);
    fetchData(merged);
  };

  return { properties, pagination, loading, search, changePage };
}
