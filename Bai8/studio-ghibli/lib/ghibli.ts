export interface GhibliCharacter {
  id: string;
  name: string;
  gender: string;
  age: string;
  eye_color: string;
  hair_color: string;
  films: string[];
  species: string;
  url: string;
}

export const GHIBLI_PEOPLE_API = "https://ghibliapi.vercel.app/people";

export async function getGhibliPeople(): Promise<GhibliCharacter[]> {
  const response = await fetch(GHIBLI_PEOPLE_API, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(
      `Không thể tải dữ liệu từ Studio Ghibli API (HTTP ${response.status})`
    );
  }

  const data: GhibliCharacter[] = await response.json();
  return data;
}
