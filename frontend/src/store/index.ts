import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface Data<T> {
  loading: boolean;
  data: T;
  error: string | null;
}

type RemoveType<Type> = Type extends
  | "setData"
  | "setLoading"
  | "setError"
  | "setUser"
  | "user"
  | "start_date"
  | "end_date"
  | "reset"
  | "setCounts"
  | "counts"
  | "searchUsers"
  | "setSearchUsers"
  | "theme"
  | "setTheme"
  | "toggleTheme"
  ? never
  : Type;

export type StoreKeyOf = RemoveType<keyof StoreProps>;

export interface StoreProps {
  searchUsers: {
    assessed: string;
    notAssessed: string;
  };
  setSearchUsers: (searchUsers: StoreProps["searchUsers"]) => void;
  counts: {
    teachers: number;
    works: number;
    sectorItems: number;
  };
  user: User;
  setUser: (user: User) => void;
  reset: () => void;
  faculties: Data<Faculty[]>;
  sectors: Data<Sector[]>;
  sectorItems: Data<SectorItems[]>;
  works: Data<Works[]>;
  chairs: Data<Chair[]>;
  stats: Data<Statistics[]>;
  deadlineForTeacher: Data<Deadline>;
  deadlineForAssessor: Data<Deadline>;
  // Theme state
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  setData: (key: StoreKeyOf, data: any) => void;
  setLoading: (key: StoreKeyOf | StoreKeyOf[]) => void;
  setError: (error: string | null, key: StoreKeyOf | StoreKeyOf[]) => void;
  setCounts: (counts: StoreProps["counts"]) => void;
}

const initialData = {
  loading: true,
  data: [],
  error: null,
};

const useStore = create(
  devtools<StoreProps>((set) => ({
    searchUsers: {
      assessed: "",
      notAssessed: "",
    },
    setSearchUsers(searchUsers) {
      set({ searchUsers }, false, "setSearchUsers");
    },
    setUser: (user: User) => set({ user }, false, "setUser"),
    setCounts: (counts) => {
      set({ counts }, false, "setCounts");
    },
    // Theme management
    theme: 'light',
    setTheme: (theme: 'light' | 'dark') => set({ theme }, false, "setTheme"),
    toggleTheme: () => set((state) => ({ 
      theme: state.theme === 'light' ? 'dark' : 'light' 
    }), false, "toggleTheme"),
    reset: () =>
      set(
        {
          chairs: initialData,
          user: {} as User,
          faculties: initialData,
          sectors: initialData,
          sectorItems: initialData,
          works: initialData,
          stats: initialData,
          counts: {
            teachers: 0,
            works: 0,
            sectorItems: 0,
          },
          deadlineForTeacher: {
            data: {
              end_date: "",
              passing_rate: 0,
              start_date: "",
            },
            loading: true,
            error: null,
          },
          theme: 'light', // Reset theme to light
        },
        false,
        "reset"
      ),
    user: {} as User,
    counts: {
      teachers: 0,
      works: 0,
      sectorItems: 0,
    },
    stats: initialData,
    faculties: initialData,
    sectors: initialData,
    sectorItems: initialData,
    works: initialData,
    deadlineForTeacher: {
      data: {
        end_date: "",
        passing_rate: 0,
        start_date: "",
      },
      loading: true,
      error: null,
    },
    deadlineForAssessor: {
      data: {
        end_date: "",
        passing_rate: 0,
        start_date: "",
      },
      loading: true,
      error: null,
    },
    chairs: initialData,
    setData: (key, data) =>
      set(
        {
          [key]: {
            data,
            loading: false,
            error: null,
          },
        },
        false,
        key
      ),
    setLoading: (key) => {
      if (Array.isArray(key)) {
        let newObj: any = {};
        key.forEach((k) => {
          newObj[k] = {
            data: [],
            loading: true,
            error: null,
          };
        });
        return set(
          {
            ...newObj,
          },
          false,
          "setLoadings"
        );
      } else {
        return set(
          {
            [key]: {
              data: [],
              loading: true,
              error: null,
            },
          },
          false,
          key + "Loading"
        );
      }
    },
    setError: (error, key) => {
      if (Array.isArray(key)) {
        let newObj: any = {};
        key.forEach((k) => {
          newObj[k] = {
            data: [],
            loading: false,
            error,
          };
        });
        return set(
          {
            ...newObj,
          },
          false,
          "setErrors"
        );
      } else {
        return set(
          {
            [key]: {
              data: [],
              loading: false,
              error,
            },
          },
          false,
          key + "Error"
        );
      }
    },
  }))
);

export default useStore;
