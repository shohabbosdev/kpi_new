import React from "react";
import { mdiAccountGroupOutline, mdiDelete } from "@mdi/js";
import { Link } from "react-router-dom";

import SectionTitle from "../../components/SectionTitle";
import MyTable from "../../components/MyTable";
import useFetch from "../../hooks/useFetch";
import Select from "../../components/Select";
import sliceString from "../../utils/sliceString";
import Pagination from "../../components/Pagination";
import avatar from "../../assets/avater.png";
import Loader from "../../components/Loader";
import ButtonLoader from "../../components/BtnLoader";
import Input from "../../components/Input";
import useDebounce from "../../hooks/useDebounce";
import exportExcel from "../../lib/exportExcel";
import { toast } from "react-hot-toast";
import Icon from "../../components/Icon";
import { authDelete, authGet } from "../../lib/auth";
import { ENDPOINTS } from "../../config/endpoints";
import { mainGet } from "../../lib/main";

interface Params {
  faculty: string;
  chair: string;
  page: number;
  fullName: string;
  email: string;
}

const Teachers = () => {
  const firstFetch = React.useRef(true);
  const fetchWithoutPage = React.useRef(false);
  const [limit, ] = React.useState(10);
  const needs = {
    faculties: () => mainGet(ENDPOINTS.FACULTIES),
    chairs: () => mainGet(ENDPOINTS.CHAIRS),
  };
  const store = useFetch<
    | "stats"
    | "sectorItems"
    | "works"
    | "deadlineForTeacher"
    | "sectors"
    | "deadlineForAssessor"
  >(needs);
  const {
    user,
    faculties: { data: faculties, loading: facultiesLoading },
    chairs: { data: chairs, loading: chairsLoading },
  } = store;

  const [users, setUsers] = React.useState<User[]>([]);
  const [loading, setLoading] = React.useState({
    usersLoading: false,
    exportLoading: false,
  });
  const [error, setError] = React.useState(null);
  const [params, setParams] = React.useState<Params>({
    faculty:
      user.role === "faculty_manager" || user.role === "chair_manager"
        ? (user.faculty as any as string)
        : "",
    chair: user.role === "chair_manager" ? (user.chair as any as string) : "",
    page: 1,
    fullName: "",
    email: "",
  });

  const debouncedInputValue = useDebounce(params.fullName, 300);
  const debouncedEmailValue = useDebounce(params.email, 300);

  const [total, setTotal] = React.useState(0);

  React.useEffect(() => {
    if (!fetchWithoutPage.current) {
      (async () => {
        setLoading({
          exportLoading: false,
          usersLoading: true,
        });
        try {
          const res = await authGet<{ total: number; users: User[] }, {}>(
            ENDPOINTS.USERS_WORKS,
            params
          );
          setUsers(res.users);
          setTotal(res.total);
        } catch (error: any) {
          setError(
            error.response.data.msg || error.response.data || "No'malum xatolik"
          );
        } finally {
          setLoading({
            exportLoading: false,
            usersLoading: false,
          });
        }
      })();
    }
  }, [params.page, params.faculty, params.chair]);

  React.useEffect(() => {
    if (!firstFetch.current) {
      setParams((prev) => ({ ...prev, page: 1 }));
      fetchWithoutPage.current = true;
      (async () => {
        try {
          const res = await authGet<{ total: number; users: User[] }, {}>(
            ENDPOINTS.USERS_WORKS,
            { ...params, page: 1 }
          );
          setUsers(res.users);
          setTotal(res.total);
        } catch (error: any) {
          setError(
            error.response.data.msg || error.response.data || "No'malum xatolik"
          );
        } finally {
          fetchWithoutPage.current = false;
        }
      })();
    } else {
      firstFetch.current = false;
    }
  }, [debouncedInputValue, debouncedEmailValue]);

  const handleExport = async () => {
    try {
      setLoading({
        usersLoading: false,
        exportLoading: true,
      });
      await exportExcel({
        faculty: params.faculty,
        chair: params.chair,
        fullName: params.fullName,
      });
    } catch (error) {
      toast.error(
        "O'qituvchilarni ma'lumotlarini olishda xatolik yuz berdi. Iltimos qaytadan urinib ko'ring!"
      );
      console.error(error);
    } finally {
      setLoading({
        usersLoading: false,
        exportLoading: false,
      });
    }
  };

  if (loading.usersLoading || facultiesLoading || chairsLoading)
    return <Loader main />;

  return error ? (
    <h1>{error}</h1>
  ) : (
    <div className="mx-auto mt-5">
      <div className="flex justify-between items-center">
        <SectionTitle
          icon={mdiAccountGroupOutline}
          iconSize={32}
          main
          title={`O'qituvchilar (${total})`}
        />
        {loading.exportLoading ? (
          <ButtonLoader
            className="bg-indigo-500 rounded-full px-5 py-2 font-medium text-xl"
            text="Exporting"
          />
        ) : user.role === "personnel" ? (
          <Link
            to="/add"
            className="text-xl font-medium bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-800"
          >
            O'qituvchi qo'shish
          </Link>
        ) : (
          <button
            className="text-xl font-medium bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-800"
            onClick={handleExport}
          >
            Excelga yuklash
          </button>
        )}
      </div>

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg mx-auto mt-5">
        <MyTable
          renderHeads={(key, cols, name) => {
            key;
            cols;
            return name;
          }}
          cols={[
            ["#", "T/R"],
            user.role === "personnel" ? ["email", "ID"] : ["", ""],
            ["fullName", "F.I.SH"],
            ["post", "Lavozim"],
            ["faculty", "Fakultet"],
            ["chair", "Kafedra"],
            ["state", "Shtat"],
            ["rate", "Ball"],
            ["avatar", "Rasm"],
            ["editors", ""],
          ]}
          renderSort={(key) => {
            if (key === "email") {
              return (
                <Input
                  className="outline-none border !border-gray-300 pl-3"
                  value={params.email}
                  text=""
                  placeholder="ID number"
                  name="employee_id_number"
                  onChange={(e) => {
                    e.preventDefault();
                    setParams((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }));
                  }}
                />
              );
            }
            if (key === "fullName") {
              return (
                <Input
                  className="outline-none border !border-gray-300 pl-3"
                  value={params.fullName}
                  text=""
                  placeholder="F.I.SH izlash"
                  name="fullName"
                  onChange={(e) => {
                    e.preventDefault();
                    setParams((prev) => ({
                      ...prev,
                      fullName: e.target.value,
                    }));
                  }}
                />
              );
            }
            if (
              !(
                user.role === "faculty_manager" || user.role === "chair_manager"
              ) &&
              key === "faculty"
            ) {
              return (
                <Select
                  options={faculties.map((sector) => ({
                    ...sector,
                    value: sector._id,
                    label: sector.name,
                  }))}
                  onChange={(e) => {
                    setParams((prev) => ({
                      ...prev,
                      faculty: e.target.value,
                      chair: "",
                      page: 1,
                    }));
                  }}
                  value={params.faculty}
                  dfValue=""
                  dfValueMsg="Barchasi"
                  dfValueDisabled={false}
                />
              );
            }
            if (user.role !== "chair_manager" && key === "chair") {
              return (
                <Select
                  options={chairs
                    .filter((c) =>
                      params.faculty ? c.faculty._id === params.faculty : c
                    )
                    .map((sector) => ({
                      ...sector,
                      value: sector._id,
                      label: sector.name,
                    }))}
                  onChange={(e) => {
                    setParams((prev) => ({
                      ...prev,
                      chair: e.target.value,
                      page: 1,
                    }));
                  }}
                  value={params.chair}
                  dfValue=""
                  dfValueMsg="Barchasi"
                  dfValueDisabled={false}
                />
              );
            }
          }}
          render={(key, data, index) => {
            if (key === "#") {
              // Calculate serial number based on current page and limit
              return (params.page - 1) * limit + index + 1;
            }
            if (key === "faculty") {
              return (
                <span>
                  {
                    faculties.find(
                      (f) => f._id === (data?.faculty as any as string)
                    )?.name
                  }
                </span>
              );
            }
            if (key === "chair") {
              return (
                <span>
                  {
                    chairs.find((f) => f._id === (data?.chair as any as string))
                      ?.name
                  }
                </span>
              );
            }
            if (key === "avatar") {
              return (
                <img
                  className="w-20 h-20 rounded-md object-cover object-center "
                  src={data.avatar ? data.avatar : avatar}
                  alt={data.fullName.split(" ")[1]}
                />
              );
            }
            if (key === "editors") {
              return user.role === "personnel" ? (
                <button
                  onClick={() => {
                    if (confirm("Rostdan o'chirmoqchimisiz")) {
                      authDelete(data._id, ENDPOINTS.DELETE, {
                        chair: data.chair,
                      })
                        .then(() => {
                          toast.success(
                            "Foydalanuvchi muvaffaqiyatli o'chirildi"
                          );
                          setUsers(users.filter((u) => u._id !== data._id));
                        })
                        .catch((error) => {
                          toast.error(
                            error.response.data.msg || "No'malum xatolik"
                          );
                        });
                    }
                  }}
                >
                  <Icon
                    path={mdiDelete}
                    className="hover:scale-125 text-red-500 transition-transform"
                    size={32}
                  />
                </button>
              ) : (
                <Link
                  className="block mb-2 py-2 px-5 rounded-full bg-blue-500 text-center font-medium text-white hover:bg-blue-700"
                  to={`/teachers/${data._id}`}
                >
                  Batafsil
                </Link>
              );
            }
            return key
              ? typeof data[key] === "string"
                ? sliceString(data[key] as string)
                : data[key]
              : null;
          }}
          data={users}
          success
        />
      </div>

      {Math.ceil(total / limit) > 1 && (
        <Pagination
          allPages={Math.ceil(total / limit) || limit}
          setCurrentPage={(page: number) =>
            setParams((prev) => ({ ...prev, page }))
          }
          currentPage={params.page}
        />
      )}
    </div>
  );
};

export default Teachers;
