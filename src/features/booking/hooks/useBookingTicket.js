import { useDispatch, useSelector } from "react-redux";
import { postBookingTicket } from "../bookingSlice";
import { toast } from "react-toastify";

export default function useBookingTicket() {
  const dispatch = useDispatch();
  const { bookingLoading, bookingError } = useSelector(
    (state) => state.booking
  );

  const handleBooking = async (body) => {
    try {
      await dispatch(postBookingTicket(body)).unwrap();
      toast.success("Đặt vé thành công!");
    } catch (err) {
      const msg = typeof err === "string" ? err : "Đặt vé thất bại!";
      toast.error(msg);
      throw err;
    }
  };

  return {
    handleBooking,
    loading: bookingLoading,
    error: bookingError,
  };
}

