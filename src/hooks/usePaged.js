import { useEffect, useState } from "react";

import { api, auth } from "@services/api";

/** One page of a paginated list from the server. `rows` is null while loading. */
export function usePaged(path, size) {
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let current = true;
    api
      .get(`${path}?page=${page}&page_size=${size}`, auth())
      .then(({ data }) => {
        if (!current) return;
        setRows(data.results);
        setPages(Math.max(1, Math.ceil(data.count / size)));
        setError("");
      })
      .catch(() => {
        if (current) setError("This didn't load. Refresh the page to try again.");
      });
    return () => {
      current = false;
    };
  }, [path, page, size]);

  return { rows, setRows, page, pages, setPage, error };
}
