import { mdiAccount } from "@mdi/js";

import SectionTitle from "../../components/SectionTitle";
import UserDataForm from "./UserDataForm";
import ResetPasswordForm from "./ResetPasswordForm";
// import ChangeAvatarForm from "./ChangeAvatarForm";
import ShowAvatar from "./ShowAvatar";
import Loader from "../../components/Loader";
import useFetch from "../../hooks/useFetch";
import { mainGet } from "../../lib/main";
import { ENDPOINTS } from "../../config/endpoints";

const Profile = () => {
  // const [files, setFiles] = React.useState<any[]>([]);
  const needs = {
    chairs: () => mainGet(ENDPOINTS.CHAIRS),
    faculties: () => mainGet(ENDPOINTS.FACULTIES),
  };

  const store = useFetch<
    | "works"
    | "sectors"
    | "sectorItems"
    | "stats"
    | "deadlineForTeacher"
    | "deadlineForAssessor"
  >(needs);
  const {
    user,
    chairs: { loading: chairsLoading },
    faculties: { loading: facultiesLoading },
  } = store;

  if (chairsLoading || facultiesLoading) {
    return <Loader main />;
  }

  return (
    <>
      <SectionTitle iconSize={32} icon={mdiAccount} title="Profile" main />
      <ShowAvatar user={user} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UserDataForm />
        <div className="flex flex-col gap-10">
          {/* <ChangeAvatarForm files={files} setFiles={setFiles} /> */}
          <ResetPasswordForm user={user} />
        </div>
      </div>
    </>
  );
};

export default Profile;
