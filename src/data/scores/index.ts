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
import liangZhiLaoHuScore from './liang-zhi-lao-hu.json';
import longDeChuanRenScore from './long-de-chuan-ren.json';
import xiaoYanZiScore from './xiao-yan-zi.json';
import shiShangScore from './shi-shang-zhi-you-ma-ma-hao.json';
import xiaoCaoScore from './xiao-cao.json';
import woNiuScore from './wo-niu-yu-huang-li-niao.json';
import rangWomenScore from './rang-wo-men-dang-qi-shuang-jiang.json';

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
export { default as liangZhiLaoHu } from './liang-zhi-lao-hu.json';
export { default as longDeChuanRen } from './long-de-chuan-ren.json';
export { default as xiaoYanZi } from './xiao-yan-zi.json';
export { default as shiShang } from './shi-shang-zhi-you-ma-ma-hao.json';
export { default as xiaoCao } from './xiao-cao.json';
export { default as woNiu } from './wo-niu-yu-huang-li-niao.json';
export { default as rangWomen } from './rang-wo-men-dang-qi-shuang-jiang.json';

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
  liangZhiLaoHuScore,
  longDeChuanRenScore,
  xiaoYanZiScore,
  shiShangScore,
  xiaoCaoScore,
  woNiuScore,
  rangWomenScore,
].map((score) => normalizeScore(score as RawScore));

export default scores;
