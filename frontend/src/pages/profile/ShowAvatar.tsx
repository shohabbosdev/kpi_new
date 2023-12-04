import avatar from "../../assets/avater.png";

const ShowAvatar = ({ user }: { user: User }) => {
  return (
    <div className="flex justify-center mb-6">
      <img
        className={`rounded-full overflow-hidden w-80 h-80 object-cover object-center border border-gray-300 p-[2px]`}
        src={user.avatar ? user.avatar : avatar}
        alt=""
      />
    </div>
  );
};

export default ShowAvatar;
