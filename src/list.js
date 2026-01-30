export default function fetchCats(limit, page) {
  return fetch(`https://api.thecatapi.com/v1/breeds?limit=${limit}&&page=${page}`);
}