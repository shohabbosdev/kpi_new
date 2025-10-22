import React from "react";
import { useNavigate } from "react-router-dom";
import ButtonLoader from "../components/BtnLoader";
import useStore from "../store";
import { formatDate } from "../utils/formatDate";
import { toast } from "react-hot-toast";
import { authPost } from "../lib/auth";
import { ENDPOINTS } from "../config/endpoints";

const Login = () => {
  const { setUser, setData } = useStore();
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const { email, password } = Object.fromEntries(formData.entries());
    try {
      setLoading(true);

      const data = await authPost<
        User & { deadline: Deadline } & { token: string },
        {
          email: FormDataEntryValue | undefined;
          password: FormDataEntryValue | undefined;
        },
        {}
      >({ email, password }, ENDPOINTS.LOGIN);
      if (data.token) {
        const { token, deadline, ...userData } = data;
        setData(
          userData.role === "assessor"
            ? "deadlineForAssessor"
            : "deadlineForTeacher",
          {
            passing_rate: deadline.passing_rate,
            start_date: formatDate(deadline.start_date),
            end_date: formatDate(deadline.end_date),
          }
        );
        setUser(userData);
        localStorage.clear();
        localStorage.setItem("token", data.token);
        navigate("/");
      }
    } catch (error: any) {
      // Handle network errors and API errors properly
      if (error.response) {
        // Server responded with error status
        if (error.response.status === 401) {
          toast.error("Login va/yoki parol noto'g'ri");
        } else {
          toast.error("Server xatolik: " + error.response.status);
        }
      } else if (error.request) {
        // Network error (no response received)
        toast.error("Serverga ulanishda xatolik. Iltimos, internet aloqangizni tekshiring.");
      } else {
        // Other errors
        toast.error("No'malum xatolik: " + error.message);
      }
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto h-[85vh] lg:py-0">
      <div className="w-full rounded-lg shadow border md:mt-0 sm:max-w-md xl:p-0 bg-slate-700 border-slate-700 dark:bg-gray-800 dark:border-gray-700">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 className="text-xl font-bold leading-tight tracking-tight md:text-2xl text-white text-center">
            Profilingiz bo'limi
          </h1>
          <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="login"
                className="block mb-2 text-lg font-medium text-white"
              >
                Login
              </label>
              <input
                type="text"
                name="email"
                id="login"
                className="border outline-none sm:text-lg rounded-lg block w-full p-2.5 bg-slate-600 border-slate-400 placeholder-slate-400 text-white dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                placeholder="**********"
                required
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block mb-2 text-lg font-medium text-white"
              >
                Parol
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  id="password"
                  placeholder="•••••••••••••••"
                  className="border outline-none sm:text-lg rounded-lg block w-full p-2.5 bg-slate-600 border-slate-400 placeholder-slate-400 text-white dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                  required
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            {loading ? (
              <ButtonLoader
                style={{ width: "100%" }}
                className="w-full justify-center"
              />
            ) : (
              <button
                type="submit"
                className="w-full text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg px-5 py-2.5 text-center uppercase tracking-wider"
              >
                Kirish
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;