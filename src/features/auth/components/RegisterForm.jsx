import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { UserPlus, Film, Sparkles, Loader2 } from "lucide-react";
import InputField from "@/components/common/InputField/InputField";
import { useState } from "react";
import validators from "@/utils/validators";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const formInfo = [
  {
    name: "taiKhoan",
    label: "Tài khoản",
    type: "text",
    placeholder: "Nhập tên đăng nhập...",
    rules: {
      isUsername: true,
      min: 3,
      max: 20,
    },
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "example@gmail.com",
    rules: {
      isEmail: true,
      min: 3,
      max: 50,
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
    name: "soDt",
    label: "Số điện thoại",
    type: "text",
    placeholder: "0123456789",
    rules: {
      isPhoneNumber: true,
      min: 10,
      max: 10,
    },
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
    name: "reTypeMatKhau",
    label: "Nhập lại mật khẩu",
    type: "password",
    placeholder: "••••••••",
    rules: {
      isPassword: true,
      min: 6,
      max: 20,
    },
  },
];

export default function RegisterForm() {
  const { handleRegister, loading } = useAuth();

  const [user, setUser] = useState({
    taiKhoan: "",
    email: "",
    hoTen: "",
    soDt: "",
    matKhau: "",
    reTypeMatKhau: "",
    maNhom: import.meta.env.VITE_MA_NHOM || "GP01",
  });

  const [validation, setValidation] = useState({
    taiKhoan: "",
    email: "",
    hoTen: "",
    soDt: "",
    matKhau: "",
    reTypeMatKhau: "",
  });

  const handleChange = (e) => {
    const { value, name } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleBlur = (e) => {
    const { value, name } = e.target;
    const dataField = formInfo.find((i) => i.name === name);

    let errorMess = validators(value, dataField.label, dataField.rules);

    if (name === "reTypeMatKhau" && value !== user.matKhau) {
      errorMess = "Mật khẩu nhập lại không khớp!";
    }

    setValidation({
      ...validation,
      [name]: errorMess,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let isValid = true;
    const newValidation = {};

    formInfo.forEach((i) => {
      const value = user[i.name];
      let errorMess = validators(value, i.label, i.rules);

      if (i.name === "reTypeMatKhau" && value !== user.matKhau) {
        errorMess = "Mật khẩu nhập lại không khớp!";
      }

      newValidation[i.name] = errorMess;

      if (errorMess) isValid = false;
    });

    setValidation(newValidation);

    if (!isValid) {
      toast.error("Vui lòng điền đầy đủ và đúng các trường thông tin");
      return;
    }

    const { reTypeMatKhau, ...registerData } = user;

    handleRegister(registerData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-xl bg-slate-900/90 rounded-3xl shadow-2xl border border-slate-800 backdrop-blur-xl overflow-hidden"
    >
      <div className="bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-indigo-600/20 px-6 py-6 text-center border-b border-slate-800">
        <Link
          to="/"
          className="mb-5 flex items-center justify-center gap-3 text-cyan-400 hover:text-cyan-300 transition-colors group shrink-0"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shadow-[0_0_20px_rgba(6,182,212,0.3)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#090d16] rounded-[14px] flex items-center justify-center">
              <Film className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-400 bg-clip-text text-transparent">
            CYBER<span className="text-cyan-400">CINEMA</span>
          </span>
        </Link>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Đăng Ký Tài Khoản Mới</h2>
        <p className="text-xs text-slate-400 mt-1 flex items-center justify-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Trở thành hội viên CyberMovie để nhận ưu đãi
        </p>
      </div>

      <div className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {formInfo.map((item) => (
              <InputField
                key={item.name}
                label={item.label}
                type={item.type}
                name={item.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={item.placeholder}
                error={validation[item.name]}
                required
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-cyan-500/25 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Đang đăng ký...
              </>
            ) : (
              <>
                <UserPlus className="w-5 h-5" /> ĐĂNG KÝ NGAY
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-400 border-t border-slate-800/80 pt-4">
          Đã có tài khoản?{" "}
          <Link
            to="/auth/login"
            className="text-cyan-400 font-bold hover:underline"
          >
            Đăng nhập ngay
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
