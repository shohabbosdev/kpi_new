import { NavigateFunction } from "react-router-dom";
import auth from "../api/auth";
import getToken, { authToken } from "./getToken";
import { StoreKeyOf, StoreProps } from "../store";
import { formatDate } from "./formatDate";

export const checkAuth = async (
  navigate: NavigateFunction,
  setUser: (user: User) => void,
  setLoading: (value: boolean) => void,
  setData: <Type extends StoreKeyOf>(
    key: Type,
    data: Type extends keyof StoreProps ? StoreProps[Type] extends { data: infer D } ? D : never : never
  ) => void
) => {
  if (getToken()) {
    setLoading(true);
    try {
      const { data } = await auth.get<{ userData: User; deadline: Deadline }>(
        "/me",
        {
          headers: authToken(),
        }
      );
      if (!data.userData.email) {
        return navigate("/login", {
          replace: true,
        });
      }
      setUser(data.userData);
      setData(
        data.userData.role === "assessor"
          ? "deadlineForAssessor"
          : "deadlineForTeacher",
        {
          passing_rate: data.deadline.passing_rate,
          start_date: formatDate(data.deadline.start_date),
          end_date: formatDate(data.deadline.end_date),
        }
      );
      navigate(`${location.pathname}${location.search}` || "/");
    } catch (error) {
      return navigate("/login", {
        replace: true,
      });
    } finally {
      setLoading(false);
    }
  } else {
    return navigate("/login", {
      replace: true,
    });
  }
};