export interface Note {
  _id: string;
  name: {
    eng: string;
    spa: string;
  };
  type: "natural" | "sharp" | "flat";
}

export interface ChordType {
  _id: string;
  name: {
    eng: string;
    spa: string;
  };
  description: {
    eng: string;
    spa: string;
  };
  intervals: string[];
}

export interface Chord {
  _id: string;
  name: {
    eng: string;
    spa: string;
  };
  images: {
    pos1: string;
  };
  notes: Array<{
    name: {
      eng: string;
      spa: string;
    };
  }>;
  note: Note;
  type: ChordType;
}

export interface ApiResponse<T> {
  data: T[];
  count: number;
  currentPage: number;
  totalPages: number;
  limit: number;
}
