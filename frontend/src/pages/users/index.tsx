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
  faculty: string;
  chair: string;
  page: number;
}

const Users = () => {
  const [users, setUsers] = React.useState<User[]>([]);
  const [params, setParams] = React.useState<Params>({
    limit: 10,
    faculty: "",
    chair: "",
    page: 1,
  });
  const handleChange = (
    e: ChangeEvent<HTMLSelectElement | HTMLInputElement>,
    key: keyof Params
  ) => {
    const value = key === 'limit' ? Number(e.target.value) || 10 : e.target.value;
    setParams((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  const [total, setTotal] = React.useState(0);
  const needs = {
    faculties: () => mainGet(ENDPOINTS.FACULTIES),
    chairs: () => mainGet(ENDPOINTS.CHAIRS),
  };
  const store = useFetch(needs);
  const { faculties, chairs } = store;
  
  // Ensure data arrays exist, but always call hooks in the same order
  const safeFaculties = faculties.data && Array.isArray(faculties.data) ? faculties.data : [];
  const safeChairs = chairs.data && Array.isArray(chairs.data) ? chairs.data : [];
  
  React.useEffect(() => {
    (async () => {
      try {
        // Use USERS_WORKS endpoint which supports filtering
        const res = await authGet<{ users: User[]; total: number }, {}>(
          ENDPOINTS.USERS_WORKS
        );
        console.log('Users API response:', res); // Debug log
        setUsers(res.users || []);
        setTotal(res.total || 0);
      } catch (error) {
        console.error('Error fetching users:', error);
        setUsers([]);
        setTotal(0);
      }
    })();
  }, []);
  
  const handleSubmit = async () => {
    setParams((prev) => ({
      ...prev,
      page: 1,
    }));
    try {
      // Use USERS_WORKS endpoint which supports filtering
      const res = await authGet<{ users: User[]; total: number }, {}>(
        ENDPOINTS.USERS_WORKS,
        { ...params, page: 1 }
      );
      console.log('Users search API response:', res); // Debug log
      setUsers(res.users || []);
      setTotal(res.total || 0);
    } catch (error) {
      console.error('Error searching users:', error);
      setUsers([]);
      setTotal(0);
    }
  };
  
  // Show loading state if any data is still loading
  if (faculties.loading || chairs.loading) {
    return <div>Loading...</div>;
  }
  
  // Calculate total pages with validation
  const totalPages = Math.ceil(total / (params.limit || 10)) || 1;
  
  return (
    <div className="flex flex-col">
      <div>
        <Link
          to="create"
          onClick={handleSubmit}
          className="my-5 bg-green-500 px-4 py-2 text-white inline-block"
        >
          Foydalanuvchi qo'shish
        </Link>
      </div>
      <div className="flex items-end gap-3">
        <div>
          <Input
            onChange={(e) => handleChange(e, "limit")}
            text="Limit"
            type="number"
            value={params.limit}
            min="1"
          />
        </div>
        <div>
          <Select
            onChange={(e) => handleChange(e, "faculty")}
            value={params.faculty}
            text="Fakultet"
            options={safeFaculties.map((s) => ({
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
            options={safeChairs.map((s) => ({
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
        Saqlash
      </button>
      <div className="overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full py-2 sm:px-6 lg:px-8">
          <div className="overflow-hidden">
            <table className="min-w-full text-left text-sm font-light">
              <thead className="border-b font-medium dark:border-neutral-500">
                <tr>
                  <th scope="col" className="px-2 py-1 dark:text-white">
                    T/R
                  </th>
                  <th scope="col" className="px-2 py-1 dark:text-white">
                    F.I.Sh
                  </th>
                  <th scope="col" className="px-2 py-1 dark:text-white">
                    Lavozimi
                  </th>
                  <th scope="col" className="px-2 py-1 dark:text-white">
                    Roli
                  </th>
                  <th scope="col" className="px-2 py-1 dark:text-white">
                    Fakultet
                  </th>
                  <th scope="col" className="px-2 py-1 dark:text-white">
                    Kafedra
                  </th>
                  <th scope="col" className="px-2 py-1 dark:text-white">
                    Sektor
                  </th>
                  <th scope="col" className="px-2 py-1 dark:text-white"></th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(users) && users.map((user, index) => (
                  <tr
                    className="border-b dark:border-neutral-500 hover:bg-gray-50 dark:hover:bg-gray-700"
                    key={user._id}
                  >
                    <td className="px-2 py-1 font-medium dark:text-white">{(params.page - 1) * params.limit + index + 1}</td>
                    <td className="px-2 py-1 dark:text-white">{user.fullName}</td>
                    <td className="px-2 py-1 max-w-sm overflow-hidden text-ellipsis dark:text-white">
                      {user.post}
                    </td>
                    <td className="px-2 py-1 dark:text-white">{user.role}</td>
                    <td className="px-2 py-1 dark:text-white">{user.faculty?.name}</td>
                    <td className="px-2 py-1 dark:text-white">{user.chair?.name}</td>
                    <td className="px-2 py-1 dark:text-white">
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
      {totalPages > 1 && (
        <Pagination
          allPages={totalPages}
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