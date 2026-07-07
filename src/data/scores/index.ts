import type { JianpuScore } from '../../types/jianpu';
import twinkleScore from './twinkle.json';
import odeToJoyScore from './ode-to-joy.json';
import maryLambScore from './mary-lamb.json';
import jasmineScore from './jasmine.json';
import auldLangSyneScore from './auld-lang-syne.json';
import greensleevesScore from './greensleeves.json';
import moonHeartScore from './moon-represents-my-heart.json';
import farewellScore from './farewell.json';
import happyBirthdayScore from './happy-birthday.json';
import kangdingScore from './kangding-love-song.json';
import liangzhuScore from './liangzhu.json';

type RawScore = Omit<JianpuScore, 'measures'> & {
  measures: JianpuScore['measures'][number]['notes'][];
};

function normalizeScore(score: RawScore): JianpuScore {
  return {
    ...score,
    measures: score.measures.map((notes) => ({ notes })),
  };
}

export { default as twinkle } from './twinkle.json';
export { default as odeToJoy } from './ode-to-joy.json';
export { default as maryLamb } from './mary-lamb.json';
export { default as jasmine } from './jasmine.json';
export { default as auldLangSyne } from './auld-lang-syne.json';
export { default as greensleeves } from './greensleeves.json';
export { default as moonHeart } from './moon-represents-my-heart.json';
export { default as farewell } from './farewell.json';
export { default as happyBirthday } from './happy-birthday.json';
export { default as kangding } from './kangding-love-song.json';
export { default as liangzhu } from './liangzhu.json';

export const scores: JianpuScore[] = [
  twinkleScore,
  odeToJoyScore,
  maryLambScore,
  jasmineScore,
  auldLangSyneScore,
  greensleevesScore,
  moonHeartScore,
  farewellScore,
  happyBirthdayScore,
  kangdingScore,
  liangzhuScore,
].map((score) => normalizeScore(score as RawScore));

export default scores;
