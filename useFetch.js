import { useState, useEffect } from 'react';

// On the live site, requests go through Vercel (see vercel.json)
const live = import.meta.env.PROD;

export default function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: true, error: '' });

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: '' });
    const address = live ? url.replace('https://dummyjson.com', '/api') : url;

    fetch(address, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.text();
      })
      .then((text) => {
        const json = live ? text.replaceAll('https://cdn.dummyjson.com', '/cdn') : text;
        setState({ data: JSON.parse(json), loading: false, error: '' });
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ data: null, loading: false, error: err.message });
      });

    return () => controller.abort();
  }, [url]);

  return state;
}
