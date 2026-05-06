import { useState } from 'react';
import usePost from '../hooks/usePost';

function PostForm() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [showForm, setShowForm] = useState(true);

  const result = usePost();

  function handleSubmit(event) {
    event.preventDefault();

    const post = {
      userId: 1,
      title: title,
      body: body
    };

    result.addPost(post);
    setShowForm(false);
  }

  function goBack() {
    setTitle('');
    setBody('');
    setShowForm(true);
  }

  if (showForm === false) {
    return (
      <div>
        <h2>Post Created</h2>

        {result.loading && <p>Loading...</p>}
        {result.error && <p>{result.error}</p>}

        {result.data && (
          <div>
            <h3>{result.data.title}</h3>
            <p>{result.data.body}</p>
            <p>ID: {result.data.id}</p>
          </div>
        )}

        <button onClick={goBack}>Go Back</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        <p>Title</p>
        <input
          value={title}
          onChange={function (event) {
            setTitle(event.target.value);
          }}
        />

        <p>Body</p>
        <textarea
          value={body}
          onChange={function (event) {
            setBody(event.target.value);
          }}
        />

        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default PostForm;