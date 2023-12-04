import React, { ChangeEvent } from "react";
import Input from "../../components/Input";
import Select from "../../components/Select";
import useFetch from "../../hooks/useFetch";
import { roles } from "../../config/roles";
import { useNavigate, useParams } from "react-router-dom";
import { mainGet } from "../../lib/main";
import { ENDPOINTS } from "../../config/endpoints";
import { authGetOne, authUpdate } from "../../lib/auth";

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

const UpdateUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const needs = {
    faculties: () => mainGet(ENDPOINTS.FACULTIES),
    sectors: () => mainGet(ENDPOINTS.SECTORS),
    chairs: () => mainGet(ENDPOINTS.CHAIRS),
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
    authUpdate(`/update/${id}`, data).then(() => {
      navigate("/users");
    });
  };

  React.useLayoutEffect(() => {
    authGetOne<{ user: User; works?: Works[] }, {}>(
      id as string,
      ENDPOINTS.USERS
    )
      .then(({ user: res }) => {
        setData({
          chair: res.chair?._id || "",
          email: res.email,
          fullName: res.fullName,
          post: res.post,
          role: res.role,
          sector: (res.sector as any)?._id || "",
          faculty: res.faculty?._id || "",
          password: "",
        });
      })
      .catch((error) => {
        alert("Error");
        console.log(error);
      });
  }, []);
  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-4xl text-slate-700">Create User</h3>
      <div>
        <Input
          value={data.fullName}
          onChange={(e) => handleChange(e, "fullName")}
          text="Full Name"
          name="fullName"
        />
      </div>
      <div>
        <Input
          onChange={(e) => handleChange(e, "email")}
          text="Email"
          type="email"
          value={data.email}
          name="email"
        />
      </div>
      <div>
        <Input
          onChange={(e) => handleChange(e, "password")}
          text="Password"
          type="password"
          value={data.password || ""}
          name="password"
        />
      </div>
      <div>
        <Input
          onChange={(e) => handleChange(e, "post")}
          text="Lavozim"
          value={data.post}
          name="post"
        />
      </div>
      <div>
        <Select
          onChange={(e) => handleChange(e, "role")}
          name="role"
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
          name="sector"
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
          name="faculty"
          value={data.faculty}
          text="Fakultet"
          options={faculties.data.map((s) => ({
            ...s,
            label: s.name,
            value: s._id,
          }))}
          dfValue={""}
          dfValueMsg="Barchasi"
          dfValueDisabled={false}
        />
      </div>
      <div>
        <Select
          onChange={(e) => handleChange(e, "chair")}
          name="chair"
          value={data.chair}
          text="Kafedra"
          options={chairs.data
            .filter((c) => c.faculty._id === data.faculty)
            .map((s) => ({
              ...s,
              label: s.name,
              value: s._id,
            }))}
          dfValue={""}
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

export default UpdateUser;
