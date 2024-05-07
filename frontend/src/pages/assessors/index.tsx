import { mdiAccountMultipleCheck } from "@mdi/js";
import SectionTitle from "../../components/SectionTitle";
import React from "react";
import { ENDPOINTS } from "../../config/endpoints";
import { mainGet } from "../../lib/main";
import CardWrapper from "../../components/CardWrapper";

import avatar from "../../assets/avater.png";
import Loader from "../../components/Loader";

interface IData {
  allWorks: number;
  uncheckedWorks: number;
  user: User;
  sector: Sector;
}

const Assessors = () => {
  const [assessors, setAssessors] = React.useState([] as IData[]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<null | string>(null);

  React.useEffect(() => {
    try {
      setLoading(true);
      (async () => {
        const res = await mainGet<IData[], {}>(ENDPOINTS.WORKS_UNCHECKED);
        setAssessors(res);
      })();
    } catch (error) {
      console.log(error);
      setError("Ma'lumotlarni olishda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  }, []);

  if (error) {
    return <div className="text-red-500 text-center">{error}</div>;
  }

  if (loading) {
    return <Loader main />;
  }

  return (
    <div className="mx-auto mt-5">
      <SectionTitle
        icon={mdiAccountMultipleCheck}
        iconSize={32}
        main
        title={`Baholovchilar (${assessors.length})`}
      />
      <div className="grid grid-cols-2 gap-3">
        {assessors.map((assessor) => (
          <CardWrapper
            key={assessor.user._id}
            className={`gap-5 items-center col-span-full lg:col-span-1 ${""}`}
          >
            <div className="flex gap-3 w-full">
              <img
                className="rounded-full overflow-hidden min-w-28 min-h-28 w-28 h-28 object-contain object-center border border-gray-300 p-[2px]"
                src={assessor.user.avatar || avatar}
                alt={assessor.user.fullName}
              />
              <div>
                <h3 className="mb-4 line-clamp-1">
                  Bo'lim: {assessor.sector.name}
                </h3>
                <h3 className="line-clamp-1">
                  F.I.SH: {assessor.user.fullName}
                </h3>
                <p className="text-xs mt-1 line-clamp-2">
                  Lavozim:{" "}
                  <span className="text-gray-700">{assessor.user.post}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-5">
              <div className="col-span-1 text-center">
                <p className="text-sm line-clamp-1">Umumiy topshiriqlar </p>
                <h5 className=" font-bold text-lg">{assessor.allWorks}</h5>
              </div>
              <div className="col-span-1 text-center">
                <p className="text-sm line-clamp-1">Baholangan topshiriqlar</p>
                <h5 className=" font-bold text-lg">
                  {assessor.allWorks - assessor.uncheckedWorks}
                </h5>
              </div>
              <div className="col-span-1 text-center">
                <p className="text-sm line-clamp-1">
                  Baholanmagan topshiriqlar
                </p>
                <h5 className=" font-bold text-lg">
                  {assessor.uncheckedWorks}
                </h5>
              </div>
            </div>
          </CardWrapper>
        ))}
      </div>
    </div>
  );
};

export default Assessors;
