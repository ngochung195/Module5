import CharacterDirectory from "./components/CharacterDirectory";
import { getGhibliPeople, type GhibliCharacter } from "@/lib/ghibli";

export default async function Home() {
  let people: GhibliCharacter[] = [];
  let errorMessage: string | null = null;

  try {
    people = await getGhibliPeople();
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "Đã xảy ra lỗi khi tải danh sách nhân vật Studio Ghibli.";
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/80 via-[#f4f7f2] to-stone-100/70">
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8 rounded-3xl border border-emerald-900/10 bg-white/90 px-6 py-8 shadow-xs backdrop-blur-sm sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-800 uppercase">
                Studio Ghibli API
              </span>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
                Danh sách nhân vật Studio Ghibli
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
                Khám phá thông tin chi tiết các nhân vật nổi tiếng trong thế giới
                phim hoạt hình Studio Ghibli được tải trực tiếp từ RESTful API công
                khai.
              </p>
            </div>

            {!errorMessage && (
              <div className="flex items-center gap-3 self-start sm:self-auto">
                <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/70 px-4 py-2.5 text-center">
                  <div className="text-2xl font-bold text-emerald-900">
                    {people.length}
                  </div>
                  <div className="text-xs font-medium text-emerald-700">
                    Nhân vật
                  </div>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        {errorMessage ? (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-5 text-rose-800"
          >
            <h2 className="font-semibold">Không thể tải dữ liệu</h2>
            <p className="mt-1 text-sm">{errorMessage}</p>
          </div>
        ) : (
          <CharacterDirectory people={people} />
        )}

        {/* Footer */}
        <footer className="mt-10 border-t border-stone-200/80 pt-5 text-center text-xs text-stone-500">
          Nguồn dữ liệu:{" "}
          <a
            href="https://ghibliapi.vercel.app/people"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-900"
          >
            ghibliapi.vercel.app/people
          </a>
        </footer>
      </main>
    </div>
  );
}
