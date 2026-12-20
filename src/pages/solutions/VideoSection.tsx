import clsx from 'clsx';
import { useState } from 'react';

import { Container } from '@/components/Container';
import { SectionHeading } from '@/components/SectionHeading';
import { InlineLink } from '@/components/TextLink';

import { VIDEOS } from './content';

const PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PLsjFGGP34PHpMV89xfoh6w1w4hY41FT5-';

/** Les vidéos. Rien n'est demandé à YouTube avant un clic. */
export function VideoSection() {
  const [video, setVideo] = useState(VIDEOS[0]);
  const [playing, setPlaying] = useState(false);

  return (
    <Container id="videos">
      <SectionHeading title="Le comprendre en vidéo">
        Six sujets tirés des soirées « Investir et s’investir ». Choisissez le vôtre.
      </SectionHeading>
      <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-bloc bg-noir text-white [--contour:#fff] md:grid-cols-[1.6fr_1fr] [&_:focus-visible]:-outline-offset-3">
        <div className="relative aspect-16/11 bg-black md:aspect-auto md:min-h-110">
          {playing ? (
            <iframe
              key={video.id}
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 size-full"
            />
          ) : (
            <>
              <img
                src="/photos/scene.jpg"
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover object-[50%_22%]"
              />
              <button
                type="button"
                onClick={() => {
                  setPlaying(true);
                }}
                className="absolute inset-x-3 bottom-3 flex w-fit items-center gap-4 rounded-[34px] bg-cuivre py-2.5 pr-6.5 pl-2.5 text-left text-[15px] leading-[1.3] font-bold text-noir hover:bg-cuivre-survol md:inset-x-6 md:bottom-6 md:text-[17px] md:leading-[1.55]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="size-12 flex-none rounded-full bg-noir p-2.75 text-white"
                >
                  <path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2Z" />
                </svg>
                <span>Lire « {video.title} »</span>
              </button>
            </>
          )}
        </div>
        <ul className="self-center p-3 md:p-5">
          {VIDEOS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                aria-current={item === video}
                onClick={() => {
                  setVideo(item);
                  setPlaying(true);
                }}
                className={clsx(
                  'block w-full rounded-[15px] px-4.5 py-3.75 text-left leading-[1.35] transition-colors duration-200',
                  item === video ? 'bg-petrole font-bold' : 'hover:bg-noir-survol',
                )}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3.5 text-[14px]">
        La vidéo vient de YouTube et ne se charge qu’au clic. Certaines règles ont pu changer depuis
        l’enregistrement.{' '}
        <InlineLink to={PLAYLIST_URL} className="underline-offset-4">
          Toutes les vidéos sur YouTube
        </InlineLink>
      </p>
    </Container>
  );
}
