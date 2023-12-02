import React, { ChangeEvent } from "react";
import toast from "react-hot-toast";
import { mdiAccount } from "@mdi/js";
import { useNavigate } from "react-router-dom";

import Input from "../../components/Input";
import auth from "../../api/auth";
import ButtonLoader from "../../components/BtnLoader";
import { authToken } from "../../utils/getToken";

interface Data {
  employee_id_number: string;
}

const AddTeacher = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState<Data>({
    employee_id_number: "",
  });
  const handleChange = (
    e: ChangeEvent<HTMLSelectElement | HTMLInputElement>,
    key: keyof Data
  ) => {
    setData((prev) => ({
      ...prev,
      [key]: e.target.value,
    }));
  };
  const handleSubmit = async () => {
    try {
      setLoading(true);
      const res = await auth.post("/teacher", data, {
        headers: authToken(),
      });
      if (res.status === 200) {
        toast.success("O'qituvchi muvaffaqiyatli qo'shildi");
        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
    } catch (error: any) {
      toast.error(error.response.data?.msg || "No'malum xatolik");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="flex flex-col gap-5">
        <h3 className="text-4xl text-slate-700">Adding teacher</h3>
        <div>
          <Input
            icon={mdiAccount}
            iconSize={22}
            onWheel={(e) => e.currentTarget.blur()}
            value={data.employee_id_number}
            type="number"
            onChange={(e) => handleChange(e, "employee_id_number")}
            text="Employee ID number"
          />
        </div>
        {loading ? (
          <ButtonLoader text="Qo'shilmoqda" />
        ) : (
          <button
            disabled={!data.employee_id_number}
            onClick={handleSubmit}
            className=" bg-blue-500 px-4 py-2 text-white max-w-max hover:bg-blue-700 rounded-md"
          >
            Qo'shish
          </button>
        )}
      </div>
    </>
  );
};

export default AddTeacher;
