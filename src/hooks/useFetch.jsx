import { useState } from 'react';

function usePost(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function postData(newPost) {
    setLoading(true);
    setError(null);

    fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newPost)
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (result) {
        setData(result);
        setLoading(false);
      })
      .catch(function () {
        setError('Could not post data');
        setLoading(false);
      });
  }

  return { data, loading, error, postData };
}

export default usePost;