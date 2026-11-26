import HomeHero from '@/components/home-hero'

const options = {
    method: 'GET',
  headers: {accept: 'application/json', Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwZDkzYjczMDFiYjA3ZmFmN2I3ZWEwOGQyYTliYjQ1NCIsIm5iZiI6MTc5MjUyNDkwOC45OCwic3ViIjoiNmFkN2MyNmNjZWY5ZjY5NzMzNzA1NDY4Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.Uv9cI5d0cPqdoXxC26hQLH0Lg_r3gUC_IZGQqns8W3o'}
};

export default async function FilmraryPage() {
  'use cache';
  const res = await fetch ( 'https://api.themoviedb.org/3/movie/popular?language=en-US' , options); 
  const data = await res.json (); 
  console.log (data); 
  
  return (
    <HomeHero movies={data.results} />
  );
}
