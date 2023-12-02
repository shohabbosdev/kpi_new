// import React from "react";
import Input from "../../components/Input";
import CardWrapper from "../../components/CardWrapper";
import { mdiAccount, mdiEmail, mdiPost } from "@mdi/js";
import Select from "../../components/Select";
import useStore from "../../store";
import ShowComponentViaRoles from "../../utils/ShowComponentViaRoles";

const UserDataForm = () => {
  const {
    faculties: { data: facultiesData },
    chairs: { data: chairsData },
    user,
  } = useStore();
  // const [faculty, setFaculty] = React.useState(
  //   (user.faculty as any as string) || ""
  // );
  // const [chair, setChair] = React.useState((user.chair as any as string) || "");

  // const handleFacultyChange = React.useCallback(
  //   (e: React.ChangeEvent<HTMLSelectElement>) => {
  //     setFaculty(e.target.value);
  //   },
  //   []
  // );

  // const handleChairChange = React.useCallback(
  //   (e: React.ChangeEvent<HTMLSelectElement>) => {
  //     setChair(e.target.value);
  //   },
  //   []
  // );

  // const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   const formData = new FormData(e.currentTarget);
  //   const data = Object.fromEntries(formData.entries());
  //   auth
  //     .patch<User>("/update", data, {
  //       headers: authToken(),
  //     })
  //     .then((res) => {
  //       if (res.status === 200) {
  //         setUser(res.data);
  //         alert("Ma'lumotlar muvaffaqiyatli yangilandi");
  //         navigate("/");
  //       }
  //     });
  // };

  const userData = [
    {
      defaultValue: user.fullName,
      name: "fullName",
      type: "text",
      icon: mdiAccount,
      iconSize: 16,
      required: true,
      className: "!border-gray-300 text-gray-600",
      disabled: true,
      text: "F.I.SH",
    },
    {
      defaultValue: user.email,
      name: "email",
      type: "email",
      icon: mdiEmail,
      iconSize: 16,
      required: true,
      className: "!border-gray-300 text-gray-600",
      disabled: true,
      text: "Login",
    },
    {
      defaultValue: user.post,
      name: "post",
      type: "text",
      icon: mdiPost,
      iconSize: 16,
      required: true,
      className: "!border-gray-300 text-gray-600",
      disabled: true,
      text: "Lavozim",
    },
  ];

  return (
    <CardWrapper className="h-full">
      <div className="flex flex-col flex-1">
        <div className="flex-1">
          {userData.map((item) => (
            <div className="mb-6" key={item.name}>
              <Input
                defaultValue={item.defaultValue}
                name={item.name}
                type={item.type}
                text={item.text}
                icon={item.icon}
                iconSize={item.iconSize}
                required={item.required}
                className={item.className}
                disabled={item.disabled}
              />
            </div>
          ))}
          <ShowComponentViaRoles
            permission={[
              "admin",
              "faculty_manager",
              "chair_manager",
              "teacher",
            ]}
          >
            <div className="mb-6">
              <Select
                disabled={true}
                options={facultiesData.map((faculty) => ({
                  ...faculty,
                  label: faculty.name,
                  value: faculty._id,
                }))}
                text="Fakultet"
                // requiredMsg="Required. Your faculty"
                // value={faculty}
                // onChange={handleFacultyChange}
                // dfValue=""
                // dfValueMsg="Fakultetni tanlang"
                required
                name="faculty"
                defaultValue={user.faculty as any as string}
              />
            </div>
          </ShowComponentViaRoles>
          <ShowComponentViaRoles
            permission={["admin", "chair_manager", "teacher"]}
          >
            <div className="mb-6">
              <Select
                disabled={true}
                options={chairsData
                  .filter(
                    (chair) =>
                      chair.faculty._id === (user.faculty as any as string)
                  )
                  .map((chair) => ({
                    ...chair,
                    label: chair.name,
                    value: chair._id,
                  }))}
                text="Kafedra"
                // requiredMsg="Required. Your e-mail"
                // value={chair || ""}
                // dfValue=""
                // dfValueMsg="Kafedrani tanlang"
                defaultValue={user.chair as any as string}
                required
                name="chair"
                // onChange={handleChairChange}
              />
            </div>
          </ShowComponentViaRoles>
        </div>
        {/* <footer className="mt-3">
          <div className="flex items-center justify-start -mb-3 flex-wrap">
            <button
              className="inline-flex justify-center items-center whitespace-nowrap focus:outline-none transition-colors focus:ring duration-150 border cursor-pointer rounded border-blue-600  ring-blue-300  bg-blue-600 text-white hover:bg-blue-700 hover:border-blue-700 mr-3 last:mr-0 mb-3 py-2 px-3"
              type="submit"
            >
              <span className="px-2">Submit</span>
            </button>
          </div>
        </footer> */}
      </div>
    </CardWrapper>
  );
};

export default UserDataForm;
