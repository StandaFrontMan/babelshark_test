export interface Customer {
  id: number;
  fname: string;
  lname: string;
  position_id: number;
  position_name?: string;
}

export interface Position {
  id: number;
  name: string;
}

export interface Translation {
  token: string;
  translation: string;
}

export interface CustomerDocument {
  _id: string;
  id: number;
  fullName: string;
  position_name: string;
}