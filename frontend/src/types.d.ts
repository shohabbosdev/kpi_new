interface Sector {
  _id: string;
  name: string;
  rate: number;
}

interface SectorItems {
  _id: string;
  name: string;
  sector: Sector;
  rate: number;
}

interface Works {
  _id: string;
  text: string;
  files: string[];
  sector: Sector;
  sector_item: SectorItems;
  user: User;
  self_rate: number;
  given_rate: number;
  rated: boolean;
  success: boolean;
  chair: string;
  comment: string;
}

interface Faculty {
  _id: string;
  name: string;
  faculty_manager: string;
}

interface Chair {
  _id: string;
  name: string;
  chair_manager: string;
  faculty: Faculty;
}

interface User {
  _id: string;
  email: string;
  avatar: string;
  fullName: string;
  post: string;
  role: string;
  faculty: Faculty;
  chair: Chair;
  sector: string;
  rate?: number;
  state: string;
}

interface Deadline {
  start_date: string;
  end_date: string;
  passing_rate: number;
}

interface Statistics {
  given_rate: number;
  chair: string;
  sectorItem: string;
  sector: string;
  faculty: string;
  self_rate: number;
}
