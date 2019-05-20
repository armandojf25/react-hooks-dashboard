import { useState, useEffect } from 'react';

function useApi(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchFn()
      .then(res => { setData(res); setError(null); })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, deps);

  return { data, loading, error };
}

export default useApi;
