import React from "react";
import Icon from "../components/Icon";
import { mdiCalendarMonth, mdiCheckboxMultipleMarkedOutline } from "@mdi/js";
import { formatDate } from "../utils/formatDate";
import ButtonLoader from "../components/BtnLoader";
import Loader from "../components/Loader";
import useStore from "../store";
import toast from "react-hot-toast";
import { mainGet, mainUpdate } from "../lib/main";
import { ENDPOINTS } from "../config/endpoints";

const DeadlineComponent = ({ type }: { type: "teacher" | "assessor" }) => {
  const {
    deadlineForTeacher: {
      data: teacher,
      error: teacherError,
      loading: teacherLoading,
    },
    deadlineForAssessor: {
      data: assessor,
      error: assessorError,
      loading: assessorLoading,
    },
    setData,
    setLoading: setDeadlineLoading,
    setError: setDeadlineError,
  } = useStore();

  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!(type === "teacher" ? teacher : assessor).passing_rate) {
      try {
        setDeadlineLoading(
          type === "teacher" ? "deadlineForTeacher" : "deadlineForAssessor"
        );
        (async function () {
          const deadline = await mainGet<Deadline, { for: string }>(
            ENDPOINTS.DEADLINE,
            {
              for: type === "teacher" ? "teacher" : "assessor",
            }
          );

          if (deadline) {
            setData(
              type === "teacher" ? "deadlineForTeacher" : "deadlineForAssessor",
              {
                passing_rate: deadline.passing_rate,
                start_date: formatDate(deadline.start_date),
                end_date: formatDate(deadline.end_date),
              }
            );
          } else {
            setDeadlineError(
              "Deadline not found",
              type === "teacher" ? "deadlineForTeacher" : "deadlineForAssessor"
            );
          }
        })();
      } catch (error: any) {
        console.log(error);
        setDeadlineError(
          error.response.data.msg || error.response.data,
          type === "teacher" ? "deadlineForTeacher" : "deadlineForAssessor"
        );
      }
    }
  }, []);

  if (type === "teacher" ? teacherLoading : assessorLoading) {
    return <Loader main />;
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    setLoading(true);
    try {
      const res = await mainUpdate<Deadline, typeof data, {}>(
        ENDPOINTS.DEADLINE,
        data,
        {
          for: type === "teacher" ? "teacher" : "assessor",
        }
      );
      setData(
        type === "teacher" ? "deadlineForTeacher" : "deadlineForAssessor",
        {
          passing_rate: res.passing_rate,
          start_date: formatDate(res.start_date),
          end_date: formatDate(res.end_date),
        }
      );
      toast.success(
        `${
          type === "teacher" ? "O'qituvchilar" : "Baholovchilar"
        } uchun deadline muvaffaqiyatli yangilandi`
      );
    } catch (error) {
      toast.error(
        "Deadline yangilashda xatolik yuz berdi. Iltimos qaytadan urinib kuring!"
      );
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    key: "start_date" | "end_date"
  ) => {
    setData(type === "teacher" ? "deadlineForTeacher" : "deadlineForAssessor", {
      ...(type === "teacher" ? teacher : assessor),
      [key]: formatDate(e.target.value),
    });
  };

  if (type === "teacher" ? teacherError : assessorError) {
    return (
      <h1 className="text-red-500 text-5xl">
        Deadlineda xatolik, qaytadan urinib ko'ring!
      </h1>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="mb-20">
        <h3 className="text-3xl text-indigo-700 font-semibold uppercase mb-7">
          {type == "teacher" ? "O’qituvchilar" : "Baholovchilar"}
        </h3>
        <div className="flex gap-16 mb-10">
          <div>
            <h3 className="text-2xl text-gray-700 font-semibold text-center uppercase mb-3">
              Boshlanish kuni
            </h3>
            <div className="relative border border-gray-400 rounded-full py-2 px-8 w-full flex items-center gap-2 cursor-pointer">
              <Icon path={mdiCalendarMonth} size={30} />
              <span className="text-xl">
                {(type === "teacher" ? teacher : assessor).start_date
                  .split("-")
                  .reverse()
                  .join("-")}
              </span>
              <input
                onChange={(e) => handleChange(e, "start_date")}
                type="date"
                value={(type === "teacher" ? teacher : assessor).start_date}
                style={{
                  position: "absolute",
                  opacity: "0",
                  left: 0,
                  width: "100%",
                  height: "100%",
                }}
                name="start_date"
              />
            </div>
          </div>
          <div>
            <h3 className="text-2xl text-gray-700 font-semibold text-center uppercase mb-3">
              Yakunlanish kuni
            </h3>
            <div className="relative border border-gray-400 rounded-full py-2 px-8 w-full flex items-center gap-2 cursor-pointer">
              <Icon path={mdiCalendarMonth} size={30} />
              <span className="text-xl">
                {(type === "teacher" ? teacher : assessor).end_date
                  .split("-")
                  .reverse()
                  .join("-")}
              </span>
              <input
                onChange={(e) => handleChange(e, "end_date")}
                type="date"
                value={(type === "teacher" ? teacher : assessor).end_date}
                style={{
                  position: "absolute",
                  opacity: "0",
                  left: 0,
                  width: "100%",
                  height: "100%",
                }}
                name="end_date"
              />
            </div>
          </div>
          {type === "teacher" && (
            <div>
              <h3 className="text-2xl text-gray-700 font-semibold text-center uppercase mb-3">
                O'tish bali
              </h3>
              <div className="relative border border-gray-400 rounded-full py-2 px-10 w-full flex items-center gap-2 cursor-pointer">
                <Icon path={mdiCheckboxMultipleMarkedOutline} size={30} />
                <input
                  type="number"
                  defaultValue={
                    (type === "teacher" ? teacher : assessor).passing_rate
                  }
                  className="bg-transparent outline-none border-none w-32 text-xl"
                  max={100}
                  onWheel={(e) => e.currentTarget.blur()}
                  name="passing_rate"
                />
              </div>
            </div>
          )}
        </div>

        {loading ? (
          <ButtonLoader />
        ) : (
          <button
            className="flex gap-5 items-center bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow whitespace-nowrap !w-max"
            type="submit"
          >
            Saqlash
          </button>
        )}
      </form>
    </>
  );
};

export default DeadlineComponent;
