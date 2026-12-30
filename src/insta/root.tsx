// Separate Remotion entry for the Instagram still images (keeps src/index.ts video-only).
// Two sets from the same designs: Bangla account @lahjiobn and English account @lahjioapp.
// Still id "ig--<lang>--<folder>--<name>" renders to out/instagram/<bangla|english>/<folder>/<name>.png (scripts/render-insta.mjs).
import React from 'react';
import {registerRoot, Still} from 'remotion';
import {LAUNCH} from './launch';
import {WEEK1} from './week1';
import {WEEK2} from './week2';
import {MILESTONES, MORE} from './more';
import {GridDay9, GridLaunch, GridWeek, HL, Profile} from './extras';
import {VIRAL_POSTS} from './viral';
import {FUNNY_POSTS} from './funny';
import {VIRAL2_POSTS} from './viral2';
import {RAMADAN_POSTS} from './ramadan';
import {WHATSAPP} from './whatsapp';
import {JOB_SHEETS} from './jobs';
import {STORIES, StickerMap} from './stories';
import {Lang, LangProvider} from './kit';
import {SOCIAL} from '../social/social';

type S = {id: string; C: React.FC; w: number; h: number};
const FOLDER: Record<Lang, string> = {bn: 'bangla', en: 'english'};

const stillsFor = (lang: Lang): S[] => {
  const id = (path: string) => 'ig--' + FOLDER[lang] + '--' + path.replace(/\//g, '--');
  const list: S[] = [
    {id: id('00-profile/profile-picture'), C: Profile, w: 1080, h: 1080},
    ...HL.map((h) => ({id: id('00-profile/' + h.file), C: h.C, w: 1080, h: 1920})),
    ...LAUNCH.map((p) => ({id: id('01-launch-grid/' + p.file), C: p.C, w: 1080, h: 1350})),
    ...WEEK1.map((p) => ({id: id('02-week-1/' + p.file), C: p.C, w: 1080, h: 1350})),
    {id: id('03-grid-preview/after-launch'), C: GridLaunch, w: 1080, h: 2250},
    {id: id('03-grid-preview/after-week-1'), C: GridWeek, w: 1080, h: 2740},
    {id: id('03-grid-preview/after-day-9'), C: GridDay9, w: 1080, h: 3720},
    ...WEEK2.map((p) => ({id: id('04-week-2/' + p.file), C: p.C, w: 1080, h: 1350})),
    ...MORE.map((p) => ({id: id('05-more-posts/' + p.file), C: p.C, w: 1080, h: 1350})),
    ...MILESTONES.map((p) => ({id: id('06-milestones/' + p.file), C: p.C, w: 1080, h: 1350})),
    ...[...VIRAL_POSTS, ...FUNNY_POSTS, ...VIRAL2_POSTS].map((p) => ({id: id('07-viral/' + p.file), C: p.C, w: 1080, h: 1350})),
    ...RAMADAN_POSTS.map((p) => ({id: id('08-ramadan-eid/' + p.file), C: p.C, w: 1080, h: 1350})),
    ...WHATSAPP.map((p) => ({id: id('09-whatsapp/' + p.file), C: p.C, w: 1080, h: 1080})),
    ...JOB_SHEETS.map((p) => ({id: id('10-jobs/' + p.file), C: p.C, w: 1080, h: 1350})),
    // Stories: Bangla only until the user has checked them (2026-12-30)
    ...(lang === 'bn' ? [...STORIES.map((p) => ({id: id('11-stories/' + p.file), C: p.C, w: 1080, h: 1920})), {id: id('11-stories/00-HELP-where-to-put-stickers'), C: StickerMap, w: 1940, h: 1450}] : []),
  ];
  return list.map((s) => {
    const Inner = s.C;
    const Wrapped: React.FC = () => (
      <LangProvider value={lang}>
        <Inner />
      </LangProvider>
    );
    return {...s, C: Wrapped};
  });
};

// Facebook page + LinkedIn company page covers (src/social/social.tsx): "social--<platform>--<lang>--<name>"
const socialStills: S[] = SOCIAL.flatMap((x) =>
  x.langs.map((lang) => {
    const Inner = x.C;
    const Wrapped: React.FC = () => (
      <LangProvider value={lang}>
        <Inner />
      </LangProvider>
    );
    return {id: `social--${x.platform}--${FOLDER[lang]}--${x.name}`, C: Wrapped, w: x.w, h: x.h};
  }),
);

export const STILLS: S[] = [...stillsFor('bn'), ...stillsFor('en'), ...socialStills];

const Root: React.FC = () => (
  <>
    {STILLS.map((s) => (
      <Still key={s.id} id={s.id} component={s.C} width={s.w} height={s.h} />
    ))}
  </>
);

registerRoot(Root);
