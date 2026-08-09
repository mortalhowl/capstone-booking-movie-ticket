import { api } from "@/services/axiosConfig";

export const systemCinemasApi = () =>
  api.get("QuanLyRap/LayThongTinHeThongRap");

export const cinemaSystemScheduleApi = (params = {}) => {
  const queryParams = {
    maNhom: params.maNhom || import.meta.env.VITE_MA_NHOM || "GP01",
  };

  if (params.maHeThongRap && String(params.maHeThongRap).trim() !== "") {
    queryParams.maHeThongRap = params.maHeThongRap;
  }

  return api.get("QuanLyRap/LayThongTinLichChieuHeThongRap", {
    params: queryParams,
  });
};

export const movieShowTimeApi = (maPhim) =>
  api.get("QuanLyRap/LayThongTinLichChieuPhim", {
    params: {
      maPhim: maPhim,
    },
  });

