import { Chord, Note, ChordType, ApiResponse } from "@/types/chords";

const API_BASE_URL = "https://www.chords.alday.dev/v1";

export class ChordsAPI {
  private static async fetchData<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }

  static async getAllChords(): Promise<ApiResponse<Chord>> {
    return this.fetchData<ApiResponse<Chord>>("/chords");
  }

  static async getChordsByNote(note: string): Promise<ApiResponse<Chord>> {
    return this.fetchData<ApiResponse<Chord>>(`/chords?note=${note}`);
  }

  static async getChordsByType(type: string): Promise<ApiResponse<Chord>> {
    return this.fetchData<ApiResponse<Chord>>(`/chords?type=${type}`);
  }

  static async getChordById(id: string): Promise<Chord> {
    return this.fetchData<Chord>(`/chords/${id}`);
  }

  static async getAllNotes(): Promise<Note[]> {
    return this.fetchData<Note[]>("/notes");
  }

  static async getAllChordTypes(): Promise<ChordType[]> {
    return this.fetchData<ChordType[]>("/chord-types");
  }

  static async getChordTypeById(id: string): Promise<ChordType> {
    return this.fetchData<ChordType>(`/chord-types/${id}`);
  }

  static async searchChords(
    note?: string,
    type?: string,
    limit?: number,
    page?: number
  ): Promise<ApiResponse<Chord>> {
    const params = new URLSearchParams();
    if (note) params.append("note", note);
    if (type) params.append("type", type);
    if (limit) params.append("limit", limit.toString());
    if (page) params.append("page", page.toString());

    const queryString = params.toString();
    return this.fetchData<ApiResponse<Chord>>(
      `/chords${queryString ? `?${queryString}` : ""}`
    );
  }
}
