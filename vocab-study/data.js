// ISEE Middle Level Verbal 단어장 (p.12-19) 인쇄물의 1~5쪽을 그대로 옮긴 데이터.
// 한 줄 = "영어|뜻|묶음". 묶음이 같은 단어는 뜻이 비슷하므로 객관식에서 서로의 오답으로 나오지 않는다.
const SETS = [
  { id: 's1', name: '시험 용어', from: '교재 p.12', words: `
verbal reasoning|언어 추론
synonym|동의어
sentence completion|문장 완성
context clue|문맥 단서
tone|어조, 말의 느낌
precision|정확성
eliminate|제거하다, 소거하다|remove
penalty|감점, 불이익
part of speech|품사
adjective|형용사
verb|동사
noun|명사` },
  { id: 's2', name: '느낌과 정도', from: '교재 p.12', words: `
positive|긍정적인
negative|부정적인
neutral|중립적인
formal|격식 있는
intense|강렬한
mild|약한, 순한|weak
broad|(뜻이) 넓은
narrow|(뜻이) 좁은
frugal|검소한|frugal
stingy|인색한|frugal
benevolent|자애로운|kind
generous|너그러운, 후한|kind
saunter|느긋하게 걷다|walk
stroll|산책하다|walk
furious|몹시 화난|angry
annoyed|짜증 난|angry` },
  { id: 's3', name: '연결어', from: '교재 p.13', words: `
although|비록 ~지만|but
but|그러나|but
however|하지만|but
yet|그렇지만|but
despite|~에도 불구하고|but
because|~때문에|because
since|~이므로|because
therefore|그러므로|so
so|그래서|so
as a result|그 결과|so` },
  { id: 's4', name: '문맥 단서', from: '교재 p.13', words: `
in other words|다시 말해|restate
that is|즉|restate
meaning|~라는 뜻|restate
or|즉|restate
fortunately|다행히
sadly|슬프게도
surprisingly|놀랍게도
wisely|현명하게
contrast|대조
cause and effect|원인과 결과
restatement|바꿔 말하기|restate
complicated|복잡한
slightly disappointed|약간 실망한
devastated|완전히 망연자실한
destroyed|파괴했다
inconvenient|불편한
predict|예측하다|predict` },
  { id: 's5', name: '동의어 문제 단어', from: '교재 p.13', words: `
meticulous|꼼꼼한|careful
careful|세심한|careful
careless|부주의한
ordinary|평범한
rapid|빠른
reluctant|꺼리는|hesitant
hesitant|주저하는|hesitant
eager|열망하는
proud|자랑스러워하는
silent|조용한|calm
abundant|풍부한|plenty
plentiful|풍족한|plenty
private|사적인|secret
useful|유용한
weak|약한|weak
concise|간결한|brief
brief|짧은|brief
confusing|혼란스러운
loud|시끄러운
dismantle|분해하다|apart
disassemble|해체하다|apart
assemble|조립하다
decorate|장식하다
repair|수리하다
tranquil|고요한|calm
calm|차분한|calm
crowded|붐비는
distant|먼
unusual|특이한` },
  { id: 's6', name: '문장 완성 단어', from: '교재 p.13', words: `
softly|작게
crowd|군중|people
audible|잘 들리는, 들을 수 있는
fragile|깨지기 쉬운
secretive|비밀스러운|secret
coach praised|코치가 칭찬했다
losses|패배
perseverance|끈기
arrogance|오만
recklessness|무모함
silence|침묵|calm
instructions|설명
left out|빠뜨렸다
elaborate|자세한
abrupt|갑작스러운
drowsy|졸린
fragrant|향기로운` },
  { id: 's7', name: '문장 완성과 어근', from: '교재 p.14', words: `
arrogance|
trait|특성
convinced|확신하는
replace|교체하다|change
remove|없애다|remove
prefix|접두사
root|어근
suffix|접미사
predictable|예측 가능한|predict` },
  { id: 's8', name: '접두사·어근·접미사', from: '교재 p.14', affix: true, words: `
bene-|좋은, 잘||benefit, benevolent
mal-|나쁜, 잘못된||malfunction, malicious
pre-|미리||preview, predict
sub-|아래에||submerge, subway
inter-|사이에||interact, international
trans-|가로질러, 변화||transport, transform
dict|말하다||dictate, verdict
scrib, script|쓰다||describe, manuscript
spect|보다||inspect, spectator
port|나르다||portable, export
aud|듣다||audible, audience
mit, miss|보내다||transmit, mission
-able, -ible|~할 수 있는||visible, flexible
-tion, -sion|행위, 상태||decision, creation
-ous|~이 가득한||cautious, generous
-less|~이 없는||fearless, careless` },
  { id: 's9', name: '어근 예시 단어', from: '교재 p.14', words: `
benefit|이익
benevolent|
malfunction|오작동
malicious|악의적인
preview|미리보기|predict
predict|
submerge|물에 잠기다
subway|지하철
interact|상호작용하다
international|국제적인
transport|운송하다|send
transform|변형시키다|change
dictate|받아쓰게 하다
verdict|평결
describe|묘사하다
manuscript|원고
inspect|점검하다
spectator|관중|people
portable|휴대용의
export|수출하다|send
audible|
audience|청중|people
transmit|전송하다|send
mission|임무
visible|보이는
flexible|유연한
decision|결정
creation|창조
cautious|조심스러운|careful
generous|
fearless|두려움 없는
careless|` },
];

// 인쇄물 3~4쪽의 문제표. 문장 완성은 인쇄물에 문장 없이 핵심어만 있어 핵심어를 그대로 쓴다.
const PROBLEMS = [
  { id: 'q1', kind: '동의어', cue: ['meticulous'], a: 'careful', x: ['careless', 'ordinary', 'rapid'] },
  { id: 'q2', kind: '동의어', cue: ['reluctant'], a: 'hesitant', x: ['eager', 'proud', 'silent'] },
  { id: 'q3', kind: '동의어', cue: ['abundant'], a: 'plentiful', x: ['private', 'useful', 'weak'] },
  { id: 'q4', kind: '동의어', cue: ['concise'], a: 'brief', x: ['confusing', 'generous', 'loud'] },
  { id: 'q5', kind: '동의어', cue: ['dismantle'], a: 'disassemble', x: ['assemble', 'decorate', 'repair'] },
  { id: 'q6', kind: '동의어', cue: ['tranquil'], a: 'calm', x: ['crowded', 'distant', 'unusual'] },
  { id: 'q7', kind: '문장 완성', cue: ['softly', 'crowd'], a: 'audible', x: ['fragile', 'hesitant', 'secretive'] },
  { id: 'q8', kind: '문장 완성', cue: ['coach praised', 'losses'], a: 'perseverance', x: ['arrogance', 'recklessness', 'silence'] },
  { id: 'q9', kind: '문장 완성', cue: ['instructions', 'left out'], a: 'elaborate', x: ['abrupt', 'drowsy', 'fragrant'] },
];

// 단어 사전: 뜻이 빈 줄은 앞에서 이미 나온 단어를 다시 가리킨다.
const WORDS = {};
for (const s of SETS) {
  s.ids = s.words.trim().split('\n').map(line => {
    const [en, ko, group, ex] = line.split('|');
    if (ko) WORDS[en] = { en, ko, group: group || '', ex: ex ? ex.split(', ') : [], affix: !!s.affix, set: s.id };
    return en;
  });
}
