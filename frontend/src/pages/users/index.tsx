import React, { ChangeEvent } from "react";
import useFetch from "../../hooks/useFetch";
import Select from "../../components/Select";
import Input from "../../components/Input";
import Pagination from "../../components/Pagination";
import { Link } from "react-router-dom";
import Icon from "../../components/Icon";
import { mdiDelete, mdiPencil } from "@mdi/js";
import { authDelete, authGet } from "../../lib/auth";
import { ENDPOINTS } from "../../config/endpoints";
import { mainGet } from "../../lib/main";
import toast from "react-hot-toast";

interface Params {
  limit: number;
  sector: string;
  faculty: string;
  chair: string;
  page: number;
}

const Users = () => {
  const [users, setUsers] = React.useState<User[]>([]);
  const [params, setParams] = React.useState<Params>({
    limit: 10,
    sector: "",
    faculty: "",
    chair: "",
    page: 1,
  });
  const handleChange = (
    e: ChangeEvent<HTMLSelectElement | HTMLInputElement>,
    key: keyof Params
  ) => {
    setParams((prev) => ({
      ...prev,
      [key]: e.target.value,
    }));
  };
  const [total, setTotal] = React.useState(0);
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
  React.useEffect(() => {
    (async () => {
      const res = await authGet<{ users: User[]; total: number }, {}>(
        ENDPOINTS.USERS
      );
      setUsers(res.users);
      setTotal(res.total);
    })();
  }, []);
  const handleSubmit = async () => {
    setParams((prev) => ({
      ...prev,
      page: 1,
    }));
    const res = await authGet<{ users: User[]; total: number }, {}>(
      ENDPOINTS.USERS,
      { ...params, page: 1 }
    );
    setUsers(res.users);
    setTotal(res.total);
  };
  return (
    <div className="flex flex-col">
      <div>
        <Link
          to="create"
          onClick={handleSubmit}
          className="my-5 bg-green-500 px-4 py-2 text-white inline-block"
        >
          Add User
        </Link>
      </div>
      <div className="flex items-end gap-3">
        <div>
          <Input
            onChange={(e) => handleChange(e, "limit")}
            text="Limit"
            type="number"
          />
        </div>
        <div>
          <Select
            onChange={(e) => handleChange(e, "sector")}
            value={params.sector}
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
            value={params.faculty}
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
            value={params.chair}
            text="Kafedra"
            options={chairs.data.map((s) => ({
              ...s,
              label: s.name,
              value: s._id,
            }))}
            dfValue=""
            dfValueMsg="Barchasi"
            dfValueDisabled={false}
          />
        </div>
      </div>
      <button
        onClick={handleSubmit}
        className="my-5 bg-blue-500 px-4 py-2 text-white"
      >
        Submit
      </button>
      <div className="overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full py-2 sm:px-6 lg:px-8">
          <div className="overflow-hidden">
            <table className="min-w-full text-left text-sm font-light">
              <thead className="border-b font-medium dark:border-neutral-500">
                <tr>
                  <th scope="col" className="px-2 py-1">
                    #
                  </th>
                  <th scope="col" className="px-2 py-1">
                    Ismi
                  </th>
                  <th scope="col" className="px-2 py-1">
                    Lavozimi
                  </th>
                  <th scope="col" className="px-2 py-1">
                    Role
                  </th>
                  <th scope="col" className="px-2 py-1">
                    Fakultet
                  </th>
                  <th scope="col" className="px-2 py-1">
                    Kafedra
                  </th>
                  <th scope="col" className="px-2 py-1">
                    Sector
                  </th>
                  <th scope="col" className="px-2 py-1"></th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr
                    className="border-b dark:border-neutral-500"
                    key={user._id}
                  >
                    <td className="px-2 py-1 font-medium">{index + 1}</td>
                    <td className="px-2 py-1">{user.fullName}</td>
                    <td className="px-2 py-1 max-w-sm overflow-hidden text-ellipsis">
                      {user.post}
                    </td>
                    <td className="px-2 py-1">{user.role}</td>
                    <td className="px-2 py-1">{user.faculty?.name}</td>
                    <td className="px-2 py-1">{user.chair?.name}</td>
                    <td className="px-2 py-1">
                      {(user.sector as any as { name: string })?.name}
                    </td>
                    <td className="px-2 py-1">
                      <Link className="block mb-2" to={`update/${user._id}`}>
                        <Icon
                          path={mdiPencil}
                          className="hover:scale-125 text-yellow-500 transition-transform"
                          size={24}
                        />
                      </Link>
                      <button
                        onClick={() => {
                          if (confirm("Rostdan o'chirmoqchimisiz")) {
                            authDelete(user._id, ENDPOINTS.DELETE, {
                              chair: user.chair?._id,
                            })
                              .then(() => {
                                toast.success("User muvaffaqiyatli o'chirildi");
                              })
                              .catch((error) => {
                                console.log(error);
                                toast.error("User o'chirib bo'lmadi");
                              });
                          }
                        }}
                      >
                        <Icon
                          path={mdiDelete}
                          className="hover:scale-125 text-red-500 transition-transform"
                          size={24}
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {Math.ceil(total / params.limit) > 1 && (
        <Pagination
          allPages={Math.ceil(total / params.limit) || params.limit}
          setCurrentPage={(page: number) =>
            setParams((prev) => ({
              ...prev,
              page,
            }))
          }
          currentPage={params.page}
        />
      )}
    </div>
  );
};

export default Users;
