import React from "react";
import useDebounce from "../../hooks/useDebounce";
import { authGet } from "../../lib/auth";
import { ENDPOINTS } from "../../config/endpoints";
import toast from "react-hot-toast";
import Input from "../../components/Input";
import useStore from "../../store";

interface Params {
  rated: boolean;
  page: number;
  limit: number;
  capacity: string;
  user: string;
}
interface Props {
  setParams: React.Dispatch<React.SetStateAction<Params>>;
  type: "assessed" | "notAssessed";
}
const ShowUsers = ({ setParams, type }: Props) => {
  const searchUsers = useStore((state) => state.searchUsers);
  const setSearchUsers = useStore((state) => state.setSearchUsers);
  const [state, setState] = React.useState({
    teachers: [] as User[],
  });

  const isAssessed = type === "assessed";

  const debouncedFullName = useDebounce(
    isAssessed ? searchUsers.assessed : searchUsers.notAssessed,
    500
  );

  React.useEffect(() => {
    if (debouncedFullName) {
      try {
        (async () => {
          const params = {
            fullName: debouncedFullName,
            role: "teacher",
            limit: 5,
          };
          const res = await authGet<
            { users: User[]; total: number },
            typeof params
          >(ENDPOINTS.USERS, params);
          setState((prev) => ({
            ...prev,
            teachers: res.users,
          }));
        })();
      } catch (error) {
        console.log(error);
        toast.error("O'qituvchini olishda xatolik yuz berdi");
      }
    } else {
      setParams((prev) => ({
        ...prev,
        user: "",
      }));
    }
  }, [debouncedFullName]);
  return (
    <div className="relative">
      <Input
        className="outline-none border !border-gray-300 pl-3"
        value={isAssessed ? searchUsers.assessed : searchUsers.notAssessed}
        text=""
        placeholder="F.I.SH..."
        name="fullName"
        onChange={(e) => {
          setSearchUsers({
            ...searchUsers,
            [isAssessed ? "assessed" : "notAssessed"]: e.target.value,
          });
        }}
      />
      {(isAssessed ? searchUsers.assessed : searchUsers.notAssessed) &&
        !!state.teachers.length && (
          <div className="absolute top-full left-0 w-auto bg-white shadow-md rounded-md border">
            <ul>
              {state.teachers.map((teacher) => (
                <li
                  className="cursor-pointer hover:bg-slate-100 px-3 py-2"
                  key={teacher._id}
                  onClick={() => {
                    setParams((prev) => ({
                      ...prev,
                      user: teacher._id,
                    }));
                    setSearchUsers({
                      ...searchUsers,
                      [isAssessed ? "assessed" : "notAssessed"]:
                        teacher.fullName,
                    });
                  }}
                >
                  {teacher.fullName}
                </li>
              ))}
            </ul>
          </div>
        )}
    </div>
  );
};

export default ShowUsers;
