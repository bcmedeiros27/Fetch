import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(function () {
    fetch(url)
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        setData(data);
        setLoading(false);
      })
      .catch(function () {
        setError('Could not fetch data');
        setLoading(false);
      });
  }, [url]);

  return { data, loading, error };
}

export default useFetch;