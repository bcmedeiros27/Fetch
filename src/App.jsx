import useFetch from './hooks/useFetch';

function App() {
  const result = useFetch('https://jsonplaceholder.typicode.com/posts');

  if (result.loading) {
    return <h1>Loading...</h1>;
  }

  if (result.error) {
    return <h1>{result.error}</h1>;
  }

  return (
    <div>
      <h1>Posts</h1>

      <h2>{result.data[0].title}</h2>
      <p>{result.data[0].body}</p>

      <h2>{result.data[1].title}</h2>
      <p>{result.data[1].body}</p>

      <h2>{result.data[2].title}</h2>
      <p>{result.data[2].body}</p>
    </div>
  );
}

export default App;