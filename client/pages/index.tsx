import { FunctionComponent } from 'react'

import { useRouter } from 'next/router';
import { useAppDispatch, useAppSelector } from '../hooks';
import { getTopMovies } from '../reducers/movie/movieTop';
import { getMovies } from '../reducers/movie/movieList';
import { getActors } from '../reducers/actor/actorList';
import MovieCard from '../components/movie/MovieCard';
import ActorCard from '../components/actor/ActorCard';
import Header from '../components/core/Header';
import Footer from '../components/core/Footer';
import Search from '../components/core/Search';
import Meta from '../components/shared/Meta';
import Loader from '../components/shared/Loader';
import Message from '../components/shared/Message';

const Home: FunctionComponent = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { loading, error, movies } = useAppSelector((state) => state.movieList);
  const { loading: loadingTop, error: errorTop, movies: topMovies } = useAppSelector((state) => state.movieTop);
  const { loading: loadingActors, error: errorActors, actors } = useAppSelector((state) => state.actorList);

  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    dispatch(getMovies());
    dispatch(getTopMovies());
    dispatch(getActors());
  }, [dispatch]);

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search/${keyword}`);
  };

  return (
    <>
      <Meta title="Home" />
      <Header />
      <Search submitHandler={submitHandler} keyword={keyword} setKeyword={setKeyword} />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Top Movies</h2>
          {loadingTop ? (
            <Loader />
          ) : errorTop ? (
            <Message variant="error">{errorTop}</Message>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {topMovies.map((movie) => (
                <MovieCard key={movie._id} movie={movie} />
              ))}
            </div>
          )}
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Latest Movies</h2>
          {loading ? (
            <Loader />
          ) : error ? (
            <Message variant="error">{error}</Message>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {movies.map((movie) => (
                <MovieCard key={movie._id} movie={movie} />
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Popular Actors</h2>
          {loadingActors ? (
            <Loader />
          ) : errorActors ? (
            <Message variant="error">{errorActors}</Message>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {actors.map((actor) => (
                <ActorCard key={actor._id} actor={actor} />
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
