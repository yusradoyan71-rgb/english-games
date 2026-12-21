const vm = require('node:vm');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = ['rotation','keep-or-pass/questions','keep-or-pass/script']
  .map(name => fs.readFileSync(__dirname+'/games/'+name+'.js','utf8')).join('\n');
vm.runInNewContext(source + `
assert.equal(new Set(CLASSROOM_BANK.map(q=>q.question)).size,160);
for(const grade of ['7','8','all']) {
  for(const topic of ['all','grammar','vocabulary']) {
    for(const count of [10,15,20,30]) {
      const batch=drawQuiz(grade,topic,count);
      assert.equal(new Set(batch.map(q=>q.question)).size,count);
      const vocab=batch.filter(q=>q.category==='Vocabulary').length;
      if(topic==='all') assert(Math.abs(count-2*vocab)<=1);
      else assert.equal(vocab,topic==='grammar'?0:count);
      for (const q of batch) {
        assert(grade==='all'||q.grade===Number(grade));
        assert.equal(new Set(q.shuffledOptions).size,4);
        assert.equal(q.shuffledOptions[q.correctOptionIndex],q.answer);
      }
    }
  }
  const twoGames=[...drawQuiz(grade,'all',30),...drawQuiz(grade,'all',30)];
  assert.equal(new Set(twoGames.map(q=>q.question)).size,60);
}
assert.equal(Array.from({length:10},getRandomReward).filter(q=>q.points<0).length,5);
`,{assert});
