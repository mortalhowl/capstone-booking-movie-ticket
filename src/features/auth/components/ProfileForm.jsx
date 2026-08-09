import { useState } from "react";
import { Edit2, Save, X } from "lucide-react";
import InputField from "@/components/common/InputField/InputField";
import Button from "@/components/common/Button/Button";
import validators from "@/utils/validators";
import { toast } from "react-toastify";
import useAuth from "../hooks/useAuth";
import { motion } from "framer-motion";

const formInfo = [
  {
    name: "taiKhoan",
    label: "Tài khoản",
    type: "text",
    placeholder: "Nhập tài khoản...",
    disabled: true,
  },
  {
    name: "matKhau",
    label: "Mật khẩu",
    type: "password",
    placeholder: "••••••••",
    rules: {
      isPassword: true,
      min: 6,
      max: 20,
    },
  },
  {
    name: "hoTen",
    label: "Họ và tên",
    type: "text",
    placeholder: "Nhập họ và tên...",
    rules: {
      min: 3,
      max: 50,
    },
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "example@gmail.com",
    rules: {
      isEmail: true,
    },
  },
  {
    name: "soDt",
    label: "Số điện thoại",
    type: "text",
    placeholder: "0123456789",
    rules: {
      isPhoneNumber: true,
    },
  },
];

export default function ProfileForm({ userInfo }) {
  const { handleUpdateProfile, loading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    taiKhoan: userInfo?.taiKhoan || "",
    matKhau: userInfo?.matKhau || "",
    hoTen: userInfo?.hoTen || "",
    email: userInfo?.email || "",
    soDt: userInfo?.soDT || userInfo?.soDt || "",
  });

  const [validation, setValidation] = useState({
    taiKhoan: "",
    matKhau: "",
    hoTen: "",
    email: "",
    soDt: "",
  });

  const handleChange = (e) => {
    const { value, name } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleBlur = (e) => {
    const { value, name } = e.target;
    const dataField = formInfo.find((i) => i.name === name);
    if (!dataField?.rules) return;

    const errorMess = validators(value, dataField.label, dataField.rules);
    setValidation({
      ...validation,
      [name]: errorMess,
    });
  };

  const handleToggleEdit = () => {
    if (isEditing) {
      setUser({
        taiKhoan: userInfo?.taiKhoan || "",
        matKhau: userInfo?.matKhau || "",
        hoTen: userInfo?.hoTen || "",
        email: userInfo?.email || "",
        soDt: userInfo?.soDT || userInfo?.soDt || "",
      });
      setValidation({
        taiKhoan: "",
        matKhau: "",
        hoTen: "",
        email: "",
        soDt: "",
      });
    }
    setIsEditing(!isEditing);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let isValid = true;
    const newValidation = {};

    formInfo.forEach((i) => {
      if (i.disabled) return;
      const value = user[i.name];
      const errorMess = validators(value, i.label, i.rules);

      newValidation[i.name] = errorMess;

      if (errorMess) isValid = false;
    });

    setValidation(newValidation);

    if (!isValid) {
      toast.error("Vui lòng điền đầy đủ và đúng các trường thông tin");
      return;
    }

    const payload = {
      ...user,
      soDT: user.soDt,
      maNhom: userInfo?.maNhom || import.meta.env.VITE_MA_NHOM || "GP01",
      maLoaiNguoiDung: userInfo?.maLoaiNguoiDung || "KhachHang",
    };

    try {
      await handleUpdateProfile(payload);
      setIsEditing(false);
    } catch (err) {
      console.error(err);
    }

  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-slate-900/80 p-6 md:p-8 rounded-3xl border border-slate-800 shadow-2xl backdrop-blur-xl"
    >
      <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Thông Tin Cá Nhân</h2>
          <p className="text-xs text-slate-400 mt-1">
            Quản lý thông tin tài khoản và cập nhật liên hệ cá nhân
          </p>
        </div>
        <button
          type="button"
          onClick={handleToggleEdit}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
            isEditing
              ? "bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700"
              : "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 hover:bg-cyan-500/30"
          }`}
        >
          {isEditing ? (
            <>
              <X className="w-4 h-4" /> Hủy
            </>
          ) : (
            <>
              <Edit2 className="w-4 h-4" /> Chỉnh Sửa
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {formInfo.map((item) => (
            <InputField
              key={item.name}
              label={item.label}
              type={item.type}
              name={item.name}
              value={user[item.name]}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={item.placeholder}
              error={validation[item.name]}
              disabled={item.disabled || !isEditing}
              required={!item.disabled}
            />
          ))}
        </div>

        {isEditing && (
          <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={handleToggleEdit}
              disabled={loading}
              className="px-5 py-2.5 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-slate-800 cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/20 transition-all cursor-pointer flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Lưu Thay Đổi
            </button>
          </div>
        )}
      </form>
    </motion.div>
  );
}
