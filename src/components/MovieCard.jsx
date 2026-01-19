import { StarIcon } from 'lucide-react';
import React from 'react'
import { useNavigate } from 'react-router-dom'
import timeFormat from '../lib/timeFormat';

const MovieCard = ({movie}) => {
    const navigate = useNavigate();
  return (
    <div className='flex flex-col justify-between p-3 bg-gray-800 rounded-2xl hover:-translate-y-1 transition duration-300 w-66'>
    <img onClick={() => navigate(`/movies/${movie._id}`)} src={movie.backdrop_path} alt='' className='rounded-lg h-52 w-full object-cover object-right-bottom cursor-pointer ' />
    <p className=' font-semibold mt-2 truncate'>{movie.title}</p>
    <p className='text-sm text-gray-400 mt-2'>
        {new Date(movie.release_date).getFullYear()} . {movie.genres.slice(0,2).map(genre => genre.name).join(" | ")} . {timeFormat(movie.runtime)}
    </p>

    <div className='flex items-center justify-between mt-4 pb-3 '>
        <button onClick={() => navigate(`/movies/${movie._id}`)} className='px-4 py-2 text-xs bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer '>
            Buy Tickets
        </button>
        <p className='flex items-center gap-1 text-sm text-gray-400 mt-1 pr-1'>
            <StarIcon className='w-4 h-4 text-primary fill-primary' />
            {movie.vote_average.toFixed(1)}
        </p>
    </div>
    </div>
  )
}

export default MovieCard




// 2nd Way 

// import React from 'react';
// import { StarIcon } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// const MovieCard = ({ movie }) => {
//   const navigate = useNavigate();

//   return (
//     <div
//       className="group relative overflow-hidden rounded-2xl bg-gray-900 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02] cursor-pointer"
//       onClick={() => navigate(`/movies/${movie._id}`)}
//     >
//       {/* Movie Poster */}
//       <img
//         src={movie.backdrop_path}
//         alt={movie.title}
//         className="w-full h-64 object-cover object-center transition-transform duration-700 group-hover:scale-110"
//       />

//       {/* Overlay gradient */}
//       <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>

//       {/* Rating Badge */}
//       <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 text-xs font-medium text-yellow-400">
//         <StarIcon className="w-3.5 h-3.5 fill-yellow-400" />
//         {movie.vote_average.toFixed(1)}
//       </div>

//       {/* Movie Info */}
//       <div className="absolute bottom-0 left-0 w-full p-4 bg-black/50 backdrop-blur-md text-white transition-all duration-500 group-hover:bg-black/70">
//         <h3 className="font-semibold text-lg truncate">{movie.title}</h3>

//         <p className="text-sm text-gray-300 mt-1 truncate">
//           {new Date(movie.release_date).getFullYear()} •{' '}
//           {movie.genres.slice(0, 2).map((g) => g.name).join(' | ')} • {movie.runtime}m
//         </p>

//         {/* Buy Tickets Button */}
//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             navigate(`/movies/${movie._id}`);
//           }}
//           className="mt-3 px-4 py-2 text-xs bg-gradient-to-r from-red-600 to-pink-500 hover:from-red-700 hover:to-pink-600 transition-all rounded-full font-semibold shadow-md hover:shadow-lg"
//         >
//           Buy Tickets
//         </button>
//       </div>
//     </div>
//   );
// };

// export default MovieCard;
