import { Chord, Note, ChordType, ApiResponse } from "@/types/chords";

const API_BASE_URL = "https://www.chords.alday.dev/v1";

export async function getAllChords(): Promise<ApiResponse<Chord>> {
  try {
    const response = await fetch(`${API_BASE_URL}/chords`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch chords:", error);
    throw new Error("Failed to fetch chords");
  }
}

export async function getChordsByNote(
  note: string
): Promise<ApiResponse<Chord>> {
  try {
    const response = await fetch(`${API_BASE_URL}/chords?note=${note}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch chords by note:", error);
    throw new Error("Failed to fetch chords by note");
  }
}

export async function getChordsByType(
  type: string
): Promise<ApiResponse<Chord>> {
  try {
    const response = await fetch(`${API_BASE_URL}/chords?type=${type}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch chords by type:", error);
    throw new Error("Failed to fetch chords by type");
  }
}

export async function getChordById(id: string): Promise<Chord> {
  try {
    const response = await fetch(`${API_BASE_URL}/chords/${id}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch chord by ID:", error);
    throw new Error("Failed to fetch chord by ID");
  }
}

export async function getAllNotes(): Promise<Note[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/notes`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch notes:", error);
    throw new Error("Failed to fetch notes");
  }
}

export async function getAllChordTypes(): Promise<ChordType[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/chord-types`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch chord types:", error);
    throw new Error("Failed to fetch chord types");
  }
}

export async function getChordTypeById(id: string): Promise<ChordType> {
  try {
    const response = await fetch(`${API_BASE_URL}/chord-types/${id}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch chord type by ID:", error);
    throw new Error("Failed to fetch chord type by ID");
  }
}

export async function searchChords(
  note?: string,
  type?: string,
  limit?: number,
  page?: number
): Promise<ApiResponse<Chord>> {
  try {
    const params = new URLSearchParams();
    if (note) params.append("note", note);
    if (type) params.append("type", type);
    if (limit) params.append("limit", limit.toString());
    if (page) params.append("page", page.toString());

    const queryString = params.toString();
    const response = await fetch(
      `${API_BASE_URL}/chords${queryString ? `?${queryString}` : ""}`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to search chords:", error);
    throw new Error("Failed to search chords");
  }
}
