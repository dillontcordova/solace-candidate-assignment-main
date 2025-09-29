export type Advocate = {
  firstName: string;
  lastName: string;
  city: string;
  degree: string;
  specialties: string[];
  yearsOfExperience: number;
  phoneNumber: number;
};

export type SortKey = keyof Advocate | null;
export type SortOrder = "asc" | "desc";