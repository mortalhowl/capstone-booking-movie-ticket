import MovieCard from "./MovieCard";
import { MovieListSkeleton } from "@/components/common/Loading/Skeletons";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import { motion } from "framer-motion";

export default function MovieList({ data, loading, error }) {
  if (loading) return <MovieListSkeleton count={10} />;

  if (error)
    return (
      <EmptyState
        message={typeof error === "string" ? error : "Lỗi tải danh sách phim"}
      />
    );

  if (!data || data.length === 0) {
    return <EmptyState message="Không có phim nào để hiển thị" />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
    >
      {data.map((movie) => (
        <MovieCard key={movie.maPhim} movie={movie} />
      ))}
    </motion.div>
  );
}
