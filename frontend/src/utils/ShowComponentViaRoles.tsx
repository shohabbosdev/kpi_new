import useStore from "../store";

interface Props {
  children: React.ReactNode;
  permission: string[];
}
const ShowComponentViaRoles = ({ children, permission }: Props) => {
  const { user } = useStore();
  return permission.includes(user.role) ? <>{children}</> : null;
};

export default ShowComponentViaRoles;
