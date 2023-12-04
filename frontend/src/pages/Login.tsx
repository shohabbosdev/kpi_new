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
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const { email, password } = Object.fromEntries(formData.entries());
    console.log(email);
    console.log(password);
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
      if (error.response.status === 401) {
        toast.error("Login va/yoki parol noto'g'ri");
      } else {
        toast.error("No'malum xatolik");
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto h-[85vh] lg:py-0">
      <div className="w-full  rounded-lg shadow border md:mt-0 sm:max-w-md xl:p-0 bg-slate-700 border-slate-700">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 className="text-xl font-bold leading-tight tracking-tight md:text-2xl text-white">
            Profilga kirish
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
                className=" border outline-none  sm:text-lg rounded-lg block w-full p-2.5 bg-slate-600 border-slate-400 placeholder-slate-400 text-white"
                placeholder="**********"
                required
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block mb-2 text-lg font-medium text-white"
              >
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="•••••••••••••••"
                className="border outline-none sm:text-lg rounded-lg  block w-full p-2.5 bg-slate-600 border-slate-400 placeholder-slate-400 text-white"
                required
              />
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
