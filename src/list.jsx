import { useEffect } from "react";
import { useState } from "react";
import fetchCats from "./list.js";
export default function List() {
  const [cats, setCats] = useState([]);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  useEffect(() => {
    fetchCats(limit, page)
      .then((res) => {
        return res.json();
      })
      .then((cats) => {
        console.log(cats);
        const breedsName = cats.map((cat) => {
          return <li><a href={cat.url} key={cat.id}>{cat.id}</a></li>;
        });

        setCats(breedsName);
      });
  }, [page, limit]);

  return (
    <>
      <input
        type="number"
        placeholder="numberOfBreeds"
        onChange={(e) => setLimit(parseInt(e.target.value, 10))}
      ></input>
      <input
        type="number"
        placeholder="numberOfPages"
        onChange={(e) => setPage(parseInt(e.target.value, 10))}
      ></input>
      <hr />
      <button onClick={() => { if (page > 0) setPage(page - 1)}}>previous Page</button>
      <p>Page: {page}</p>
      <button onClick={() => setPage(page + 1)}>Next Page</button>
      <ul>{cats}</ul>
    </>
  );
}
