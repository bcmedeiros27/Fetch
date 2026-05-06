import { useState } from 'react';

function usePost() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function addPost(post) {
    setLoading(true);

    fetch('http://localhost:3000/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(post)
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (newPost) {
        setData(newPost);
        setLoading(false);
      })
      .catch(function () {
        setError('Something went wrong');
        setLoading(false);
      });
  }

  return { data, loading, error, addPost };
}

export default usePost;