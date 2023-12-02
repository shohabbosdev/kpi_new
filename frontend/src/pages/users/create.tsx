import React, { ChangeEvent } from "react";
import Input from "../../components/Input";
import getFaculties from "../../lib/getFaculties";
import getSectors from "../../lib/getSectors";
import getChairs from "../../lib/getChairs";
import Select from "../../components/Select";
import useFetch from "../../hooks/useFetch";
import { roles } from "../../config/roles";
import registerUser from "../../lib/registerUser";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

interface Data {
  email: string;
  password: string;
  fullName: string;
  post: string;
  sector: string;
  faculty: string;
  chair: string;
  role: string;
}

const CreateUsers = () => {
  const navigate = useNavigate();
  const needs = {
    faculties: getFaculties,
    sectors: getSectors,
    chairs: getChairs,
  };
  const store = useFetch<
    | "stats"
    | "sectorItems"
    | "works"
    | "deadlineForTeacher"
    | "deadlineForAssessor"
  >(needs);
  const { faculties, sectors, chairs } = store;

  const [data, setData] = React.useState<Data>({
    email: "",
    fullName: "",
    password: "",
    post: "",
    chair: "",
    faculty: "",
    role: "teacher",
    sector: "",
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
      const res = await registerUser(data);
      if (res._id) {
        navigate("/users");
      }
    } catch (error: any) {
      toast.error(error.response.data?.msg || "No'malum xatolik");
      console.log(error);
    }
  };
  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-4xl text-slate-700">Create User</h3>
      <div>
        <Input onChange={(e) => handleChange(e, "fullName")} text="Full Name" />
      </div>
      <div>
        <Input
          onChange={(e) => handleChange(e, "email")}
          text="Email"
          type="email"
        />
      </div>
      <div>
        <Input
          onChange={(e) => handleChange(e, "password")}
          text="Password"
          type="password"
        />
      </div>
      <div>
        <Input onChange={(e) => handleChange(e, "post")} text="Lavozim" />
      </div>
      <div>
        <Select
          onChange={(e) => handleChange(e, "role")}
          value={data.role}
          text="Role"
          options={roles.map((r) => ({
            label: r,
            value: r,
          }))}
        />
      </div>
      <div>
        <Select
          onChange={(e) => handleChange(e, "sector")}
          value={data.sector}
          text="Sector"
          options={sectors.data.map((s) => ({
            ...s,
            label: s.name,
            value: s._id,
          }))}
          dfValue=""
          dfValueMsg="Barchasi"
          dfValueDisabled={false}
        />
      </div>
      <div>
        <Select
          onChange={(e) => handleChange(e, "faculty")}
          value={data.faculty}
          text="Fakultet"
          options={faculties.data.map((s) => ({
            ...s,
            label: s.name,
            value: s._id,
          }))}
          dfValue=""
          dfValueMsg="Barchasi"
          dfValueDisabled={false}
        />
      </div>
      <div>
        <Select
          onChange={(e) => handleChange(e, "chair")}
          value={data.chair}
          text="Kafedra"
          options={chairs.data
            .filter((c) => c.faculty._id === data.faculty)
            .map((s) => ({
              ...s,
              label: s.name,
              value: s._id,
            }))}
          dfValue=""
          dfValueMsg="Barchasi"
          dfValueDisabled={false}
        />
      </div>
      <button
        onClick={handleSubmit}
        className="my-5 bg-blue-500 px-4 py-2 text-white"
      >
        Submit
      </button>
    </div>
  );
};

export default CreateUsers;
