import React from "react";
import { mdiFormTextboxPassword, mdiOnepassword } from "@mdi/js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import CardWrapper from "../../components/CardWrapper";
import Input from "../../components/Input";
import ButtonLoader from "../../components/BtnLoader";
import { authPost } from "../../lib/auth";

const ResetPasswordForm = ({ user }: { user: User }) => {
  const [loading, setLoading] = React.useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());
    if (data.newPassword !== data.confirmPassword) {
      return toast.error("Yangi parol va tasdiqlash paroli bir xil emas!");
    }
    setLoading(true);
    try {
      const params = { ...data, email: user.email };
      const res = await authPost<{ success: boolean }, typeof params, {}>(
        params,
        "/reset"
      );
      if (res.success) {
        toast.success("Parol muvaffaqiyatli yangilandi");
        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
    } catch (error) {
      console.log(error);
      toast.error("Parol yangilashda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <CardWrapper className="h-full">
      <form onSubmit={handleSubmit} className="flex flex-col flex-1">
        <div className="flex-1">
          <div className="mb-6">
            <Input
              text="Joriy parol"
              name="password"
              type="password"
              requiredMsg="Majburiy. Sizning joriy parolingiz"
              required
              icon={mdiOnepassword}
            />
          </div>
          <hr className="my-6 -mx-6 border-t border-gray-100" />
          <div className="mb-6">
            <Input
              text="Yangi parol"
              name="newPassword"
              type="password"
              requiredMsg="Majburiy. Sizning yangi parolingiz"
              required
              icon={mdiFormTextboxPassword}
            />
          </div>
          <div className="mb-6">
            <Input
              text="Yangi parolni tasdiqlash"
              name="confirmPassword"
              type="password"
              requiredMsg="Majburiy. Yangi parolingizni yana bir marta qaytaring"
              required
              icon={mdiFormTextboxPassword}
              min={6}
            />
          </div>
        </div>
        <footer className="mt-2">
          <div className="flex items-center justify-start flex-wrap">
            {loading ? (
              <ButtonLoader text="Saqlanmoqda" />
            ) : (
              <button
                className="transition-colors cursor-pointer rounded bg-blue-600 text-white hover:bg-blue-700 py-2 px-3"
                type="submit"
              >
                <span className="px-2">Saqlash</span>
              </button>
            )}
          </div>
        </footer>
      </form>
    </CardWrapper>
  );
};

export default ResetPasswordForm;
