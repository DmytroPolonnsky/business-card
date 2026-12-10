import { profile, type Lang } from '../data'

// Головний блок: фото, ім'я, посада та одне речення
export default function ProfileCard({ lang }: { lang: Lang }) {
  return (
    <section aria-labelledby="name" className="flex flex-col items-center text-center">
      <img
        src={profile.photo}
        alt={profile.photoAlt[lang]}
        width={160}
        height={160}
        className="h-32 w-32 rounded-full object-cover ring-1 ring-neutral-200 md:h-40 md:w-40 dark:ring-neutral-800"
      />

      <h1 id="name" className="mt-8 text-4xl font-semibold tracking-tight md:text-5xl">
        {profile.name[lang]}
      </h1>

      <p className="mt-3 text-lg font-medium text-teal-700 md:text-xl dark:text-teal-300">{profile.role[lang]}</p>

      <p className="mt-6 max-w-md text-lg text-neutral-600 dark:text-neutral-400">{profile.tagline[lang]}</p>
    </section>
  )
}
