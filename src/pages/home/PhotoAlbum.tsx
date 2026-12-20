import { useEffect, useRef, useState } from 'react';

import { Print } from '@/components/Print';

import { photoUrl, type Profile } from './profiles';

const PAGE_TURN: Keyframe[] = [
  { transform: 'rotate(1.6deg) rotateY(0)' },
  { transform: 'rotate(-2deg) rotateY(-112deg)', opacity: 1, offset: 0.85 },
  { transform: 'rotate(-2deg) rotateY(-120deg)', opacity: 0 },
];

/** La photo du profil, sur deux cartons. Au changement, l'ancienne photo se tourne comme une page. */
export function PhotoAlbum({ profile }: { profile: Profile }) {
  const [current, setCurrent] = useState(profile);
  const [previous, setPrevious] = useState<Profile | null>(null);

  if (profile !== current) {
    setPrevious(current);
    setCurrent(profile);
  }

  return (
    <div className="relative z-2 mx-2.5 h-75 perspective-[1800px] md:mx-0 md:h-[min(52vh,500px)] md:min-h-107.5">
      <div className="absolute inset-0 -z-10 -rotate-[3.2deg] rounded-carte bg-petrole-carton md:left-6" />
      <div className="absolute inset-0 -z-10 rotate-[4.2deg] rounded-carte bg-cuivre md:left-6" />
      <AlbumPrint profile={current} />
      {previous && (
        <TurningPrint
          key={previous.name}
          profile={previous}
          onEnd={() => {
            setPrevious(null);
          }}
        />
      )}
    </div>
  );
}

function AlbumPrint({ profile }: { profile: Profile }) {
  return (
    <Print
      src={photoUrl(profile.photo, 1300)}
      alt={profile.alt}
      caption={profile.caption}
      className="absolute inset-0 flex origin-[0_50%] transform-[rotate(1.6deg)] flex-col md:left-6"
      imageClass="h-0 min-h-0 flex-1"
    />
  );
}

function TurningPrint({ profile, onEnd }: { profile: Profile; onEnd: () => void }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const finish = useRef(onEnd);

  useEffect(() => {
    finish.current = onEnd;
  });

  useEffect(() => {
    const print = wrapper.current?.firstElementChild;
    if (!print || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish.current();
      return;
    }
    const animation = print.animate(PAGE_TURN, {
      duration: 850,
      easing: 'cubic-bezier(.5,0,.15,1)',
    });
    animation.onfinish = () => {
      finish.current();
    };
    return () => {
      animation.cancel();
    };
  }, []);

  return (
    <div ref={wrapper} aria-hidden="true" className="contents">
      <AlbumPrint profile={profile} />
    </div>
  );
}
