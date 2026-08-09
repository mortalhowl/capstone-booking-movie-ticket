import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSystemCinemas } from "../cinemaSlice";

export default function useSystemCinemas() {
  const dispatch = useDispatch();
  const { systemCinemas, systemCinemasLoading, systemCinemasError } =
    useSelector((state) => state.cinema);

  useEffect(() => {
    if (!systemCinemas || systemCinemas.length === 0) {
      dispatch(getSystemCinemas());
    }
  }, [dispatch, systemCinemas]);

  return {
    systemCinemas: systemCinemas || [],
    loading: systemCinemasLoading,
    error: systemCinemasError,
    refetch: () => dispatch(getSystemCinemas()),
  };
}
