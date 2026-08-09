import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  systemCinemasApi,
  cinemaSystemScheduleApi,
  movieShowTimeApi,
} from "./cinemaApi";

export const getSystemCinemas = createAsyncThunk(
  "cinema/getSystemCinemas",
  async (_, thunkAPI) => {
    try {
      const { data } = await systemCinemasApi();
      return data.content;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.content ||
          error.message ||
          "Lỗi lấy thông tin hệ thống rạp"
      );
    }
  }
);

export const getCinemaSystemSchedule = createAsyncThunk(
  "cinema/getCinemaSystemSchedule",
  async (params, thunkAPI) => {
    try {
      const { data } = await cinemaSystemScheduleApi(params);
      return data.content;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.content ||
          error.message ||
          "Lỗi lấy lịch chiếu hệ thống rạp"
      );
    }
  }
);

export const getMovieShowTime = createAsyncThunk(
  "cinema/getMovieShowTime",
  async (params, thunkAPI) => {
    try {
      const { data } = await movieShowTimeApi(params);
      return data.content;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.content ||
          error.message ||
          "Lỗi lấy lịch chiếu phim"
      );
    }
  }
);

const initialState = {
  systemCinemas: [],
  systemCinemasLoading: false,
  systemCinemasError: null,

  systemSchedule: [],
  systemScheduleLoading: false,
  systemScheduleError: null,

  showTime: [],
  showTimeLoading: false,
  showTimeError: null,

  loading: false,
  error: null,
};

const cinemaSlice = createSlice({
  name: "cinema",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSystemCinemas.pending, (state) => {
        state.systemCinemasLoading = true;
        state.systemCinemasError = null;
      })
      .addCase(getSystemCinemas.fulfilled, (state, action) => {
        state.systemCinemasLoading = false;
        state.systemCinemas = action.payload;
      })
      .addCase(getSystemCinemas.rejected, (state, action) => {
        state.systemCinemasLoading = false;
        state.systemCinemasError = action.payload;
      })

      .addCase(getCinemaSystemSchedule.pending, (state) => {
        state.systemScheduleLoading = true;
        state.loading = true;
        state.systemScheduleError = null;
        state.error = null;
      })
      .addCase(getCinemaSystemSchedule.fulfilled, (state, action) => {
        state.systemScheduleLoading = false;
        state.loading = false;
        state.systemSchedule = action.payload;
      })
      .addCase(getCinemaSystemSchedule.rejected, (state, action) => {
        state.systemScheduleLoading = false;
        state.loading = false;
        state.systemScheduleError = action.payload;
        state.error = action.payload;
      })

      .addCase(getMovieShowTime.pending, (state) => {
        state.showTimeLoading = true;
        state.showTimeError = null;
      })
      .addCase(getMovieShowTime.fulfilled, (state, action) => {
        state.showTimeLoading = false;
        state.showTime = action.payload;
      })
      .addCase(getMovieShowTime.rejected, (state, action) => {
        state.showTimeLoading = false;
        state.showTimeError = action.payload;
      });
  },
});

export default cinemaSlice.reducer;
