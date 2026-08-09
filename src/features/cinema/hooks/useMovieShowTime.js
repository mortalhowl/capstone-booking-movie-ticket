import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { getMovieShowTime } from "../cinemaSlice";
import { useDispatch, useSelector } from "react-redux";

export default function useMovieShowTime() {
  const dispatch = useDispatch();
  const { maPhim } = useParams();
  const { showTime, showTimeLoading, showTimeError } = useSelector(
    (state) => state.cinema
  );

  useEffect(() => {
    if (maPhim) {
      dispatch(getMovieShowTime(maPhim));
    }
  }, [dispatch, maPhim]);

  return {
    showTime,
    loading: showTimeLoading,
    error: showTimeError,
    refetch: () => maPhim && dispatch(getMovieShowTime(maPhim)),
  };
}

