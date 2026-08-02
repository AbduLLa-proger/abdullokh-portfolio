import Image from "next/image";

export const Hero = () => {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto grid min-h-[520px] max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-10">
        <div>
          <p className="mb-4 text-lg font-medium text-violet-400">Привет, я</p>

          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Абдуллох Бойбеков
          </h1>

          <p className="mt-5 text-2xl font-medium text-violet-500">
            Frontend разработчик
          </p>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            Создаю современные, быстрые и удобные веб-приложения с фокусом на
            качество, производительность и пользовательский опыт.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-medium text-white transition hover:opacity-90"
            >
              Смотреть проекты
            </a>

            <a
              href="/resume.pdf"
              className="rounded-lg border border-white/20 px-6 py-3 font-medium text-white transition hover:border-white/40 hover:bg-white/5"
            >
              Скачать резюме
            </a>
          </div>
        </div>

        <div className="relative hidden h-[440px] items-center justify-center lg:flex">
          <div className="absolute h-[340px] w-[340px] rounded-full bg-gradient-to-br from-blue-600/20 to-violet-600/30 blur-3xl" />

          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(circle,black,transparent_72%)]" />

          <div className="relative h-full w-full max-w-[500px]">
            <Image
              src="/abdullokh.png"
              alt="Абдуллох Бойбеков"
              width={900}
              height={900}
              priority
              className="absolute bottom-0 left-[48%] z-10 h-[465px] w-auto -translate-x-1/2 object-contain rounded-[30px]"
            />

            <div className="absolute left-0 top-28 z-20 rounded-2xl border border-white/10 bg-slate-950/60 px-5 py-4 shadow-xl backdrop-blur-md">
              <p className="text-2xl font-semibold text-white">15+</p>
              <p className="text-sm text-slate-400">Проектов</p>
            </div>

            <div className="absolute right-0 top-12 z-20 rounded-2xl border border-white/10 bg-slate-950/60 px-5 py-4 shadow-xl backdrop-blur-md">
              <p className="text-2xl font-semibold text-white">4+</p>
              <p className="text-sm text-slate-400">Года опыта</p>
            </div>

            <div className="absolute bottom-10 right-0 z-20 rounded-2xl border border-white/10 bg-slate-950/60 px-5 py-4 shadow-xl backdrop-blur-md">
              <p className="text-2xl font-semibold text-white">100%</p>
              <p className="text-sm text-slate-400">Фокус на качестве</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
