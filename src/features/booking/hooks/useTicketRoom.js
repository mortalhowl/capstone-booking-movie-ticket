import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getTicketRoom } from "../bookingSlice";
import { useEffect } from "react";

export default function useTicketRoom() {
  const { maLichChieu } = useParams();
  const dispatch = useDispatch();
  const { data, roomLoading, roomError, loading, error } = useSelector(
    (state) => state.booking
  );

  useEffect(() => {
    if (maLichChieu) {
      dispatch(getTicketRoom(maLichChieu));
    }
  }, [dispatch, maLichChieu]);

  const refetch = () => {
    if (maLichChieu) {
      dispatch(getTicketRoom(maLichChieu));
    }
  };

  return {
    data,
    loading: roomLoading ?? loading,
    error: roomError ?? error,
    refetch,
  };
}

