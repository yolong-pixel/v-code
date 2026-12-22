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
  // 수학 용어 단어장의 5~9쪽. "영어|뜻|묶음||쉬운 설명·예(또는 할 일)"
  { id: 'm1', math: true, name: '문장제 단어', from: '단어장 5쪽', words: `
triangle inequality|삼각형의 변 길이 조건|||두 변의 합 > 나머지 한 변
distribute|분배법칙을 쓰다|||2(n + 4) = 2n + 8
fixed|정해진
individual values|각각의 값|each
age|나이|age
older than|~보다 나이 많은|age
each|각각, 하나당|each||$3.50 each
cost|비용, 값이 ~이다|money
spent|쓴 돈|money
remain|남다
reasonable|말이 되는|||답의 크기 점검
backsolve|보기를 대입해 풀기|sub` },
  { id: 'm2', math: true, name: '문장제 유형', from: '단어장 5~6쪽', words: `
constant rate|일정한 속력·비율|||계속 같은 빠르기
machine / pack|기계 / 포장하다
twice as many as|~의 두 배만큼
mixture|혼합
concentrate|원액, 농축액|||물에 타는 진한 액
for every|~마다|||2 cups for every 6 cups
trap|함정
intermediate result|중간 결과|||아직 최종 답 아님
irrelevant information|필요 없는 정보` },
  { id: 'm3', math: true, name: '수 감각', from: '단어장 6~7쪽', words: `
divisibility|나누어떨어짐|div
divisible by|~로 나누어떨어지는|div||342 is divisible by 9
factor|약수, 인수|factor||6의 약수: 1, 2, 3, 6
factor pair|곱해서 그 수가 되는 짝|factor||2 × 3 = 6
multiple|배수|||3, 6, 9
prime number|소수(素數)|sosu||약수가 1과 자기 자신뿐
whole number|0과 자연수|||0, 1, 2, …
fraction|분수
decimal|소수(小數)|sosu||0.75
percent|퍼센트
equivalent|값이 같은|||3/4 = 0.75 = 75%
greatest common factor (GCF)|최대공약수
least common multiple (LCM)|최소공배수
break apart|쪼개서 계산
compensate|보정해서 계산|||199를 200 − 1로
double and halve|한쪽은 2배, 한쪽은 절반
cancel|약분하다
benchmark|기준값|||10%, 25%, 50%` },
  { id: 'm4', math: true, name: '어림과 대입', from: '단어장 7쪽', words: `
composite number|합성수|||약수가 3개 이상
even / odd|짝수 / 홀수
statement|문장, 진술
numerator / denominator|분자 / 분모
digit|숫자(자릿수)|||342의 3, 4, 2
approximate value|어림값|about
round|반올림하다, 어림하다|about||198을 200으로
substitution|대입|sub
replace|바꿔 넣다|sub
closest to|~에 가장 가까운|about
consecutive integers|연속하는 정수|||16, 17, 18` },
  { id: 'm5', math: true, name: '비와 비율', from: '단어장 8쪽', words: `
middle|가운데
fee|수수료, 요금|money
ratio|비|ratio||3 : 4
proportion|비례식|ratio||두 비가 같음
discount|할인|sale||원래 가격에서 빼기
markup|가격 인상분|||원래 가격에 더하기
percent change|증감률|||변한 양 ÷ 원래 양
original amount|원래 값` },
  { id: 'm6', math: true, name: '퍼센트와 규칙', from: '단어장 8~9쪽', words: `
solve|풀다
unit price|단가|||1개 가격
lower|더 낮은|down
sale price|할인가|sale
grow / increase|늘다 / 증가하다
decrease|감소하다|down
pattern|규칙|pattern
sequence|수열|||규칙 있는 수의 나열
term|항|term||수열의 각 수
arithmetic sequence|등차수열|||같은 수를 더함
geometric pattern|등비 규칙|pattern||같은 수를 곱함
alternate|번갈아 나타나다
cycle|주기, 반복
consecutive terms|이웃한 항|term
constant difference / factor|일정한 차 / 일정한 배수
row / column|행(가로줄) / 열(세로줄)
axis|축|||그래프의 가로·세로선
input / output|입력값 / 결과값` },
  { id: 'm7', math: true, phrase: true, name: '문제 표현', from: '단어장 5~9쪽', words: `
Their ages total 27.|나이의 합이 27|||더해서 27인 식
How old is Ben?|Ben은 몇 살인가|||묻는 사람 확인
How much money remains?|남은 돈은 얼마인가|||전체 − 쓴 돈
Which number is prime?|어느 수가 소수인가|||약수 확인
What is ... written as a decimal?|~을 소수로 쓰면|||소수로 바꾸기
Which fraction is equivalent to ...?|~과 같은 분수는|||값 비교
How long does the trip take?|이동 시간은|||거리 ÷ 속력
Which statement is true?|맞는 설명은|||보기 하나씩 확인
Which value is closest to ...?|~에 가장 가까운 값은|||어림하기
Simplify ...|간단히 하시오|||약분하기
Find 3a + 2 if a = 4.|a가 4일 때 값|||대입하기
Which expression always equals ...?|항상 같은 식은|||전개 또는 대입
What is the unit rate?|단위 비율은|||1단위당 값
What is the new price?|새 가격은|||인상분 더하기 또는 할인 빼기
What is the percent decrease?|감소율은|||줄어든 양 ÷ 원래 양
Find the next term.|다음 항을 구하시오|||규칙 찾기` },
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
// 수학은 replace처럼 영어 단어장과 뜻이 다른 단어가 있어 id 앞에 m:을 붙여 구분한다.
const WORDS = {};
for (const s of SETS) {
  s.ids = s.words.trim().split('\n').map(line => {
    const [en, ko, group, ex, note] = line.split('|');
    const id = (s.math ? 'm:' : '') + en;
    if (ko) WORDS[id] = { en, ko, group: group || '', ex: ex ? ex.split(', ') : [], note: note || '', affix: !!s.affix, phrase: !!s.phrase, math: !!s.math, set: s.id };
    return id;
  });
}
