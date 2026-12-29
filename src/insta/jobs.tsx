// Job phrase sheets (user asked 2026-12-29): one image per trade pack on lahjio.com, 8 phrases, made to be sent to a coworker.
// Phrases: src/insta/jobsData.json, imported from the app's content packs by scripts/import-job-phrases.mjs.
// Odd = indigo, even = light. Captions: out/instagram/job-captions.md. House rule: transliteration BIG, Arabic script small.
import React from 'react';
import {C} from '../theme';
import {Ar, Icon, Post, V, sub, useT} from './kit';
import {Cta} from './viral';
import DATA from './jobsData.json';

type Row = string[]; // Arabic, bn transliteration, en transliteration, bn meaning, en meaning
type Sec = 'h' | 'k' | 's';
type Job = {id: string; file: string; title: [string, string]; send: [string, string]; icon: string};

// icons that kit.tsx doesn't have (24x24 line icons)
const MORE: Record<string, React.ReactNode> = {
  bike: (<><circle cx="5.5" cy="17" r="3.2" /><circle cx="18.5" cy="17" r="3.2" /><path d="M5.5 17h7l3-7h-3M15.5 10l3 7M3 6h6v5H3z" /></>),
  helmet: (<><path d="M3 17h18v2.5H3zM5 17v-2a7 7 0 0 1 14 0v2" /><path d="M10 8.3V13M14 8.3V13" /></>),
  broom: (<><path d="M14 10 20 3" /><path d="M10.5 8.5 15.500 13.500 12 20.500 3.500 12z" /><path d="M7 14.500l2-2M9.800 17.300l2-2" /></>),
  shield: (<><path d="M12 3l8 3v6c0 4.500-3.300 7.800-8 9-4.700-1.200-8-4.500-8-9V6z" /><path d="M8.500 12l2.500 2.500 4.500-5" /></>),
  glasses: (<><circle cx="6.500" cy="14" r="4" /><circle cx="17.500" cy="14" r="4" /><path d="M10.500 13.500q1.500-1.200 3 0M2.500 13 5 6.500M21.500 13 19 6.500" /></>),
  box: (<><path d="M3.500 7.500 12 3l8.500 4.500v9L12 21l-8.500-4.500z" /><path d="M3.500 7.500 12 12l8.500-4.500M12 12v9" /></>),
  wrench: <path d="M20.500 6.500a5 5 0 0 1-6.700 5.900L6.500 19.700a2 2 0 0 1-2.800-2.800l7.300-7.300A5 5 0 0 1 17 3l-3 3 .800 3.200L18 10z" />,
  palm: (<><path d="M12.500 9c-.500 4 0 8 1 12M9 21h8" /><path d="M12.500 9C10 5.500 6.500 5 4 7.500c3-.500 6 0 8.500 1.500zM12.500 9c1-4 4.500-5.500 7.500-4-3 .500-5.500 1.800-7.500 4zM12.500 9c3-1 6.500.500 7.500 4-2-2-4.500-3.500-7.500-4zM12.500 9C9 9 6.500 11 6 14.500 7.500 12 9.700 10 12.500 9z" /></>),
};

const JOBS: Job[] = [
  {id: 'driver', file: 'driver', icon: 'car', title: ['ড্রাইভারদের জন্য', 'for drivers'], send: ['একজন ড্রাইভারকে পাঠাও', 'Send it to a driver']},
  {id: 'delivery', file: 'delivery-rider', icon: 'bike', title: ['ডিলিভারি রাইডারদের জন্য', 'for delivery riders'], send: ['একজন রাইডারকে পাঠাও', 'Send it to a rider']},
  {id: 'construction', file: 'construction', icon: 'helmet', title: ['নির্মাণ কর্মীদের জন্য', 'for construction'], send: ['সাইটের গ্রুপে পাঠাও', 'Send it to your site group']},
  {id: 'restaurant', file: 'restaurant', icon: 'food', title: ['রেস্টুরেন্ট কর্মীদের জন্য', 'for restaurant staff'], send: ['একজন ওয়েটারকে পাঠাও', 'Send it to a waiter']},
  {id: 'cleaning', file: 'cleaner', icon: 'broom', title: ['ক্লিনারদের জন্য', 'for cleaners'], send: ['একজন ক্লিনারকে পাঠাও', 'Send it to a cleaner']},
  {id: 'security', file: 'security-guard', icon: 'shield', title: ['সিকিউরিটি গার্ডদের জন্য', 'for security guards'], send: ['একজন গার্ডকে পাঠাও', 'Send it to a guard']},
  {id: 'sales', file: 'sales-staff', icon: 'bag', title: ['সেলসম্যানদের জন্য', 'for sales staff'], send: ['দোকানের বন্ধুকে পাঠাও', 'Send it to a shop friend']},
  {id: 'optical', file: 'optical-shop', icon: 'glasses', title: ['চশমার দোকানের জন্য', 'for optical shops'], send: ['চশমার দোকানের কাউকে পাঠাও', 'Send it to optical shop staff']},
  {id: 'office', file: 'office-boy', icon: 'cup', title: ['অফিস বয়দের জন্য', 'for office and tea boys'], send: ['অফিসের বন্ধুকে পাঠাও', 'Send it to an office friend']},
  {id: 'warehouse', file: 'warehouse', icon: 'box', title: ['গুদাম কর্মীদের জন্য', 'for warehouse staff'], send: ['গুদামের গ্রুপে পাঠাও', 'Send it to your warehouse group']},
  {id: 'mechanic', file: 'mechanic', icon: 'wrench', title: ['মেকানিকদের জন্য', 'for mechanics'], send: ['একজন মেকানিককে পাঠাও', 'Send it to a mechanic']},
  {id: 'farm', file: 'farm-worker', icon: 'palm', title: ['খামার কর্মীদের জন্য', 'for farm workers'], send: ['খামারের কাউকে পাঠাও', 'Send it to a farm worker']},
];
const LABEL: Record<Sec, [string, string, string]> = {h: ['তুমি শুনবে', "You'll hear", 'headphones'], k: ['জরুরি শব্দ', 'Words to know', 'bookmark'], s: ['তুমি বলবে', 'You say', 'chat']};

const Section: React.FC<{k: Sec; rows: Row[]; v: V}> = ({k, rows, v}) => {
  const t = useT();
  const say = k === 's';
  const head = say ? C.mint : C.ink;
  return (
    <div style={{borderRadius: 30, overflow: 'hidden', border: v === 'light' ? `3px solid ${say ? C.mint : C.ink}` : 'none', background: '#fff', color: C.ink}}>
      <div style={{background: head, color: say ? C.ink : '#fff', height: 46, display: 'flex', alignItems: 'center', gap: 14, padding: '0 28px', fontSize: 30, fontWeight: 700}}>
        <Icon name={LABEL[k][2]} size={34} color={say ? C.ink : C.mint} stroke={2.3} />
        {t(LABEL[k][0], LABEL[k][1])}
      </div>
      {rows.map(([ar, b, e, mb, me], i) => (
        <div key={ar} style={{height: 85, display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', borderTop: i ? `2px solid ${C.line}` : 'none'}}>
          <div style={{flex: 1, whiteSpace: 'nowrap'}}>
            <div style={{fontSize: 40, fontWeight: 700, lineHeight: 1.12, color: C.green7}}>{t(b, e)}</div>
            <div style={{fontSize: 29, fontWeight: 600, lineHeight: 1.2, color: C.ink}}>{t(mb, me)}</div>
          </div>
          <Ar size={34} color={C.muted} style={{lineHeight: 1.3, whiteSpace: 'nowrap'}}>{ar}</Ar>
        </div>
      ))}
    </div>
  );
};

const Sheet: React.FC<{job: Job; v: V}> = ({job, v}) => {
  const t = useT();
  const d = (DATA as unknown as Record<string, Partial<Record<Sec, Row[]>>>)[job.id];
  const g = v === 'green';
  return (
    <Post v={v} tag={t('কাজের আরবি', 'Arabic for work')}>
      <div style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: -6}}>
        <div style={{width: 118, height: 118, borderRadius: 36, background: C.mint, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
          {MORE[job.icon] ? (
            <svg width={80} height={80} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">{MORE[job.icon]}</svg>
          ) : (
            <Icon name={job.icon} size={80} color={C.ink} stroke={1.9} />
          )}
        </div>
        <div style={{whiteSpace: 'nowrap'}}>
          <div style={{fontSize: 42, fontWeight: 600, lineHeight: 1.2, color: sub(v)}}>{t('৮টা সৌদি আরবি কথা', '8 Saudi Arabic phrases')}</div>
          <div style={{fontSize: 68, fontWeight: 700, lineHeight: 1.2, color: g ? C.mint : C.green7}}>{t(...job.title)}</div>
        </div>
      </div>
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14}}>
        {(['h', 'k', 's'] as Sec[]).filter((k) => d[k]).map((k) => <Section key={k} k={k} rows={d[k]!} v={v} />)}
      </div>
      <div style={{marginTop: -26, marginBottom: -14}}><Cta v={v} icon="users" t={t(...job.send)} /></div>
    </Post>
  );
};

export const JOB_SHEETS: {file: string; C: React.FC}[] = JOBS.map((job, i) => ({
  file: `${String(i + 1).padStart(2, '0')}-${job.file}`,
  C: () => <Sheet job={job} v={i % 2 ? 'light' : 'green'} />,
}));
