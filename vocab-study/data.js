// ISEE Middle Level Verbal 단어장 (p.12-19) 인쇄물의 1~5쪽을 그대로 옮긴 데이터.
// 한 줄 = "영어|뜻|묶음". 묶음이 같은 단어는 뜻이 비슷하므로 객관식에서 서로의 오답으로 나오지 않는다.
const SETS = [
  // 1월 3일까지 숙제: "Part Two: Sentence Completion (Q1~17 선택지)" 인쇄물. 겹치는 단어는 뜻풀이를 합쳐 한 번만 적었다.
  { id: 'c1', test: true, part2: true, name: '문장 완성 Q1~5', from: 'unanimous ~ speculative', words: `
unanimous|만장일치의||||everyone agrees
disputed|논란이 있는|unsure|||argued about
temporary|일시적인|q17|||for a short time
uncertain
premature|시기상조의|soon|||too early
ceremonial|의례적인||||for a formal event
impartial|공정한||||fair to all sides
routine|일상적인|usual|||usual, everyday
flexible|유연한, 융통성 있는|flex|||easy to bend or change
antiquated|구식의||||very old-fashioned
convenient|편리한|flex|||easy to use
costly|비용이 많이 드는|cost|||expensive
versatile|다용도의|flex|||useful in many ways
fragile
decorative|장식용의||||used to look pretty
expensive|비싼|cost|||costing a lot
obscure|모호한, 잘 알려지지 않은|q7|||unclear, little known
succinct|간결한|short|||short and clear
repetitive|반복적인||||saying things again
speculative|추측에 근거한|unsure|||based on guessing` },
  { id: 'c2', test: true, part2: true, name: '문장 완성 Q6~10', from: 'pleasant ~ accidental', words: `
pleasant|기분 좋은|happy|||nice
subtle|미묘한|hide|||hard to notice
accidental|우연한, 우발적인|spon|||not planned
dramatic|극적인||||big and sudden
suspicious|의심하는|trust|||not trusting
silent|조용한|quiet|||quiet
competitive|경쟁적인||||wanting to win
cooperative|협력적인||||working together
abundant|풍부한|many|||more than enough
varied|다양한||||of many kinds
timely|시기적절한||||at the right time
meager|빈약한|q4|||too little
wary|경계하는|care trust|||careful, not trusting
delighted|아주 기뻐하는|happy|||very happy
indifferent|무관심한|q6|||not caring, not interested
obedient
incomplete|불완전한, 미비한||||not finished, missing parts
consistent|일관된|last|||staying the same
deceptive|속이는, 현혹하는||||misleading
accidental` },
  { id: 'c3', test: true, part2: true, name: '문장 완성 Q11~17', from: 'spontaneous ~ fortunate', words: `
spontaneous|자발적인|spon|||happening naturally
muted|소리를 죽인|quiet|||quiet, soft
rehearsed|미리 연습한||||practiced before
reluctant
flexible
generous
precise|정밀한|exact|||very exact
approximate|대략적인||||close but not exact
reserved|내성적인, 차분한|quiet|||quiet about feelings
confused|혼란스러운|q7|||not understanding
boastful|뽐내는||||showing off
reckless
indifferent
receptive|수용적인|flex|||open to ideas
unaware|모르는||||not knowing
resistant|저항하는|q16 stub|||against change
ordinary
incomplete
exaggerated|과장된||||made to sound bigger
credible|믿을 만한||||believable
methodical|체계적인|order care|||careful, step by step
improvised|즉흥적인|spon|||made up on the spot
hasty|성급한|soon q15|||too fast
casual|대충 하는, 편안한|q15|||relaxed, not careful
stubborn|고집 센|stub|||not changing your mind
resourceful|수완 있는||||good at solving problems
inexperienced|경험이 부족한||||new to something
fortunate|운 좋은||||lucky` },
  { id: 'c4', test: true, part2: true, name: '비슷한 말, 반대말', from: '두 단어씩 함께 외우기', words: `
meager
scant
precise
exact
temporary
provisional
wary
cautious
costly
expensive
succinct
brief
routine
ordinary
obscure
cryptic
sparse
crowded
impoverished
wealthy
permanent
abundant
cooperative
competitive
receptive
resistant
approximate
spontaneous
rehearsed
reserved
boastful
expand
shorten` },
  // 12월 30일 단어 시험: "Part One: Synonyms (Q1~20)" 인쇄물(test). 여섯째 칸은 인쇄물의 Easy English.
  // 두 번 나온 7개(crowded, cautious, cheerful, repair, ordinary, wealthy, permanent)는 두 뜻풀이를 합쳐 한 번만 적었다.
  { id: 't1', test: true, name: 'Q1~5', from: 'amend ~ translate', words: `
amend|수정하다|q1|||change to make better
announce|발표하다||||tell everyone
copy|복사하다||||make the same thing
reject|거절하다||||say no to
revise|개정하다|q1|||change and improve
ravage|황폐화하다|q2|||damage badly
devastate|초토화하다|q2|||destroy badly
inspect|점검하다|look|||check carefully
organize|정리하다||||put in order
protect|보호하다||||keep safe
rebuke|꾸짖다|q3|||speak angrily to
amuse|즐겁게 하다||||make someone smile
assist|돕다||||help
question|질문하다, 의문을 품다||||ask about, doubt
scold|야단치다|q3|||tell off
sparse|드문, 희박한|q4|||thinly spread
crowded|붐비는, 빽빽한||||full of people or things
fertile|비옥한||||good for growing
orderly|질서 있는|order|||neat
scant|부족한, 얼마 안 되는|q4|||very little
abridge|축약하다|q5|||make shorter
expand|확장하다||||make bigger
praise|칭찬하다||||say good things about
shorten|줄이다|q5|||make short
translate|번역하다||||change the language` },
  { id: 't2', test: true, name: 'Q6~10', from: 'callous ~ replace', words: `
callous|냉담한|q6|||not caring about others
cautious|조심스러운, 신중한|care|||careful
cheerful|명랑한, 쾌활한|happy|||happy
insensitive|둔감한, 무신경한|q6|||not noticing feelings
obedient|순종적인, 순종하는||||doing what you're told
cryptic|아리송한, 비밀스러운|q7|||hard to understand
celebrated|유명한||||famous and admired
nearby|가까운||||close
polished|윤이 나는, 세련된||||smooth, well done
puzzling|헷갈리게 하는|q7|||confusing
discern|알아차리다, 분별하다|q8|||notice or understand
detect|감지하다|q8|||find or notice
ignore|무시하다||||pay no attention to
repair|수리하다, 고치다|q10|||fix
summarize|요약하다||||tell the main points
fervent|열렬한|q9|||full of strong feeling
doubtful|의심스러운|unsure trust|||not sure
ordinary|평범한, 보통의|usual|||normal
passionate|열정적인|q9|||showing strong feelings
private|사적인||||not public
restore|복원하다|q10|||bring back to before
observe|관찰하다|look|||watch
remove|제거하다||||take away
repair
replace|교체하다||||put a new one in` },
  { id: 't3', test: true, name: 'Q11~15', from: 'discreet ~ patient', words: `
discreet|신중한|care|||careful not to embarrass
noisy|시끄러운||||loud
obvious|분명한||||easy to see
reckless|무모한|q15|||not careful, risky
tactful|눈치 있는, 재치 있는|care|||polite and careful
mitigate|완화하다|q12|||make less bad
alleviate|경감하다|q12|||make pain or trouble less
examine|조사하다|look|||look at closely
intensify|강화하다||||make stronger
predict|예측하다||||say what will happen
destitute|극빈한|q13|||without money or food
crowded
grateful|감사하는||||thankful
impoverished|빈곤한|q13|||very poor
wealthy|부유한||||rich
intricate|복잡하고 정교한|q14|||very detailed
brief|짧은|short|||short
complex|복잡한|q14|||having many parts
fragile|깨지기 쉬운, 부서지기 쉬운||||easy to break
ordinary
negligent|태만한, 부주의한|q15|||not taking proper care
alert|경계하는|care|||watching carefully
careless|부주의한|q15|||not careful
generous|너그러운, 후한, 넉넉한|q18 many|||happy to give
patient|참을성 있는||||able to wait calmly` },
  { id: 't4', test: true, name: 'Q16~20', from: 'reluctant ~ thorough', words: `
reluctant|꺼리는, 마지못한|q16|||not wanting to
certain|확신하는|sure|||sure
cheerful
disinclined|내키지 않는|q16|||unwilling
eager|열망하는|q9|||wanting very much
tentative|잠정적인|q17|||not final yet
confident|자신 있는|sure|||sure of yourself
exact|정확한|exact|||completely correct
permanent|영구적인, 영속적인|last|||lasting forever
provisional|임시의|q17|||for now only
benevolent|자애로운|q18|||kind and helpful
cautious
kindhearted|마음씨 착한|q18|||warm and kind
strict|엄격한||||firm about rules
wealthy
inevitable|불가피한|q19|||sure to happen
distant|먼||||far away
preventable|예방 가능한||||can be stopped
unavoidable|피할 수 없는|q19|||cannot be stopped
uncertain|불확실한|unsure|||not sure
superficial|피상적인|q20|||only on the surface
hidden|숨겨진|hide|||not seen
permanent
shallow|얕은|q20|||not deep
thorough|철저한|care order|||complete and careful` },
  { id: 't5', test: true, name: '같은 뜻 짝 20쌍', from: '문제 단어와 정답', words: `
amend
revise
ravage
devastate
rebuke
scold
sparse
scant
abridge
shorten
callous
insensitive
cryptic
puzzling
discern
detect
fervent
passionate
restore
repair
discreet
tactful
mitigate
alleviate
destitute
impoverished
intricate
complex
negligent
careless
reluctant
disinclined
tentative
provisional
benevolent
kindhearted
inevitable
unavoidable
superficial
shallow` },
  // 12월 23일 숙제 인쇄물 3장(hw). 영어 단어장과 뜻풀이가 달라 따로 둔다.
  { id: 'h1', hw: true, name: '숙제 1장', from: 'fear ~ evidence', words: `
fear|두려움, 공포
fearless|두려움이 없는, 용감한
without|~없이
demolish|철거하다, 완전히 파괴하다|gone
eliminate|제거하다, 없애다|gone
ignore|무시하다, 모른 척하다
polish|닦다, 윤을 내다, 다듬다
admire|존경하다, 감탄하다
obedient|순종적인, 말을 잘 듣는
reckless|무모한, 신중하지 못한|reck
grateful|감사하는, 고마워하는
skeptical|회의적인, 의심하는
accept|받아들이다, 수락하다
instead|대신에
reliable|믿을 수 있는, 신뢰할 만한|bel
evidence|증거, 근거` },
  { id: 'h2', hw: true, name: '숙제 2장', from: 'composed ~ careless', words: `
composed|침착한, 차분한
scarce|부족한, 드문, 희귀한
candid|솔직한, 숨김없는|honest
honest and direct|정직하고 솔직한, 숨김없이 직접적인|honest
quite|꽤, 상당히, 완전히|very
bold|대담한, 용감한, 굵은
identical|동일한, 똑같은
cautious|조심스러운, 신중한
aware|알고 있는, 인식하고 있는
extremely|극도로, 매우|very
wealthy|부유한, 재산이 많은
plausible|그럴듯한, 타당해 보이는|bel
believable|믿을 만한, 믿을 수 있는|bel
obsolete|쓸모없게 된, 구식의
outdated|시대에 뒤떨어진, 구식의
novel|새로운, 참신한 / 소설
frugal|검소한, 절약하는
careless|부주의한, 조심성 없는|reck` },
  // 비교(cmp)에서는 셋째 칸이 묶음이 아니라 짝이다. 짝의 뜻은 객관식 보기에 꼭 함께 나온다.
  { id: 'h3', hw: true, cmp: true, name: '헷갈리는 단어 비교', from: '숙제 3장', words: `
fear|두려움|fearless||비교: fearless 두려움이 없는
fearless|두려움이 없는|fear||비교: fear 두려움
plausible|논리적으로 그럴듯한|believable||비교: believable 믿을 수 있는
believable|믿을 수 있는|plausible||비교: plausible 논리적으로 그럴듯한
obsolete|더 이상 사용되지 않는, 폐물이 된|outdated||비교: outdated 유행이나 시대에 뒤처진
outdated|유행이나 시대에 뒤처진|obsolete||비교: obsolete 더 이상 사용되지 않는, 폐물이 된
candid|솔직하고 숨김없는|honest and direct||비교: honest and direct 정직하고 직접적인
honest and direct|정직하고 직접적인|candid||비교: candid 솔직하고 숨김없는
frugal|돈이나 자원을 아껴 쓰는|careless||비교: careless 부주의한
careless|부주의한|frugal||비교: frugal 돈이나 자원을 아껴 쓰는` },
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
  // 수학 1~4쪽: 먼저 외울 것(first). 4쪽의 연필 꺾쇠 표시는 p4 끝(교재 p.21 끝)에 있다.
  { id: 'p1', math: true, first: true, name: '시험 안내', from: '단어장 1쪽', words: `
quantitative reasoning|수리 추론|||수학적으로 생각해서 푸는 영역
mathematics achievement|수학 성취도|||배운 수학 지식을 묻는 영역
word problem|문장제|||글로 된 수학 문제
quantitative comparison|수량 비교|||두 값 중 어느 쪽이 큰지 고르기
answer choices|선택지|||A, B, C, D
calculation / computation|계산|calc
arithmetic|산수, 사칙연산|calc
estimate|어림하다|about||대략의 값 구하기
operation|연산|calc||+, −, ×, ÷
formula|공식|expr
concept|개념
algebra|대수|||문자를 쓰는 수학
geometry|기하, 도형
measurement|측정|||길이, 무게, 시간 등
data|자료|||표, 그래프의 정보
unit|단위|||cm, hours, dollars
scratch work|풀이 메모|||연습장 계산
mental math|암산|calc` },
  { id: 'p2', math: true, first: true, name: '식으로 바꾸는 말', from: '단어장 2쪽', words: `
sum|합|sum||the sum of a and b = a + b
total|총합|sum
increased by|~만큼 증가한|up||x increased by 5 = x + 5
more than|~보다 많은(큰)|up||3 more than x = x + 3
difference|차|||큰 수 − 작은 수
decreased by|~만큼 감소한|down||x decreased by 5 = x − 5
less than / fewer than|~보다 적은(작은)|down||5 less than x = x − 5 (순서 주의)
product|곱|mul||a × b
times|배, 곱하기|mul||3 times x = 3x
of|~의 (보통 곱하기)|mul||half of 10 = 5
quotient|몫|quo||a ÷ b
per|~당|each||miles per hour 시간당 마일
divided by|~로 나눈|quo
ratio of a to b|a 대 b의 비|ratio||a : b
rate|비율, 속력|rate||1단위당 양
percent of|~의 백분율|pct||30% of 80 = 0.3 × 80
is / equals / gives|~이다, 같다|eq||=
at least / no less than|적어도, 이상|||≥
at most / no more than|많아야, 이하|||≤
quantity|수량, 값
expression|식|expr||3n − 7
equation|방정식, 등식|expr||2x + 3 = 7` },
  { id: 'p3', math: true, first: true, name: '식 세우기와 수량 비교', from: '단어장 3쪽', words: `
translate|(말을 식으로) 바꾸다|sub
unit rate|단위 비율|rate||1시간당, 1개당 값
distance|거리
average|평균
twice|두 배|twice||twice x = 2x
equally|똑같이|eq||shared equally 똑같이 나누기
receive|받다
length / width|가로(길이) / 세로(너비)|len
rectangle|직사각형
area / perimeter|넓이 / 둘레
greater|더 큰|up
equal|같은|eq
relationship|관계|||크다, 작다, 같다
cannot be determined|알 수 없다|||정보만으로 정할 수 없음
variable|변수|||x, y, n
positive / negative|양수 / 음수
integer|정수|int||…, −1, 0, 1, …
zero|0
restriction / condition|제한 조건|||x > 0 같은 것
simplify|간단히 하다, 약분하다
drawn to scale|실제 비율대로 그린|||아니면 눈대중 금지` },
  { id: 'p4', math: true, first: true, phrase: true, name: '문제 표현 (수량 비교)', from: '단어장 4쪽', words: `
Which expression means ...?|어느 식이 ~을 뜻하는가|||말을 식으로 바꾸기
How many ...?|몇 개인가|||개수 구하기
How many more ...?|몇 개 더 많은가|||빼기
How much greater ...?|얼마나 더 큰가|||빼기
What is 25% of 60?|60의 25%는|||곱하기
How long does the trip take?|얼마나 걸리는가, 이동 시간은|||시간 구하기, 거리 ÷ 속력
Column A / Column B|A열 / B열|||두 값 비교
The quantity in Column A is greater.|A열이 더 크다|||보기 A
The quantity in Column B is greater.|B열이 더 크다|||보기 B
The two quantities are equal.|두 값이 같다|||보기 C
The relationship cannot be determined from the information given.|주어진 정보로는 알 수 없다|||보기 D` },
  { id: 'p5', math: true, first: true, name: '비교 예제 단어', from: '단어장 4쪽', words: `
given|~이 주어졌을 때|||Given x > 0
any number|어떤 수든|||음수, 0, 분수 포함
no additional information|추가 정보 없음
squared|제곱한|||y² = y × y
side length|변의 길이|len
triangle|삼각형|tri` },
  { id: 'm1', math: true, name: '문장제 단어', from: '단어장 5쪽', words: `
triangle inequality|삼각형의 변 길이 조건|tri||두 변의 합 > 나머지 한 변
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
constant rate|일정한 속력·비율|rate||계속 같은 빠르기
machine / pack|기계 / 포장하다
twice as many as|~의 두 배만큼|twice
mixture|혼합
concentrate|원액, 농축액|||물에 타는 진한 액
for every|~마다|each||2 cups for every 6 cups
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
whole number|0과 자연수|int||0, 1, 2, …
fraction|분수
decimal|소수(小數)|sosu||0.75
percent|퍼센트|pct
equivalent|값이 같은|eq||3/4 = 0.75 = 75%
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
consecutive integers|연속하는 정수|int||16, 17, 18` },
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
grow / increase|늘다 / 증가하다|up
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
How long does the trip take?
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
  // 시험지 단어로 새로 지은 문장 완성 문제. 시험지에 있는 문장이 아니다.
  { id: 't:s1', test: true, sent: true, kind: '문장', text: "All twelve judges picked the same winner, so the vote was ___.", cue: [], a: 't:unanimous', x: ["t:disputed", "t:temporary", "t:uncertain"], why: "All twelve, the same: 모두 똑같이 골랐어요.", ko: "심사위원 열두 명이 모두 같은 우승자를 골라서, 투표는 ( )였다." },
  { id: 't:s2', test: true, sent: true, kind: '문장', text: "It would be ___ to celebrate now, because the game is only half over.", cue: [], a: 't:premature', x: ["t:ceremonial", "t:impartial", "t:routine"], why: "only half over: 아직 끝나지 않아 너무 일러요.", ko: "경기가 아직 반밖에 안 끝났으니, 지금 축하하는 것은 ( )." },
  { id: 't:s3', test: true, sent: true, kind: '문장', text: "Next to the new tablets, the school's thirty-year-old computers looked ___.", cue: [], a: 't:antiquated', x: ["t:flexible", "t:convenient", "t:costly"], why: "thirty-year-old: 아주 오래된 것이에요.", ko: "새 태블릿 옆에 있으니, 학교의 30년 된 컴퓨터는 ( ) 보였다." },
  { id: 't:s4', test: true, sent: true, kind: '문장', text: "This ___ jacket can be a raincoat, a blanket, or even a small tent.", cue: [], a: 't:versatile', x: ["t:fragile", "t:decorative", "t:expensive"], why: "쓰임이 세 가지나 나와요.", ko: "이 ( ) 재킷은 비옷도, 담요도, 작은 텐트도 될 수 있다." },
  { id: 't:s5', test: true, sent: true, kind: '문장', text: "Her ___ answer used only six words but explained everything clearly.", cue: [], a: 't:succinct', x: ["t:obscure", "t:repetitive", "t:speculative"], why: "only six words, clearly: 짧고 분명해요.", ko: "그녀의 ( ) 대답은 여섯 단어뿐이었지만 모든 것을 분명하게 설명했다." },
  { id: 't:s6', test: true, sent: true, kind: '문장', text: "The difference between the two paint colors was so ___ that most people thought they were the same.", cue: [], a: 't:subtle', x: ["t:pleasant", "t:accidental", "t:dramatic"], why: "thought they were the same: 차이를 알아채기 어려워요.", ko: "두 페인트 색의 차이가 너무 ( ) 대부분의 사람은 같은 색이라고 생각했다." },
  { id: 't:s7', test: true, sent: true, kind: '문장', text: "The two teams stopped arguing and became ___, sharing their tools and ideas.", cue: [], a: 't:cooperative', x: ["t:suspicious", "t:silent", "t:competitive"], why: "sharing: 서로 나누며 함께 일해요.", ko: "두 팀은 다툼을 멈추고 ( ) 되어, 도구와 생각을 나누었다." },
  { id: 't:s8', test: true, sent: true, kind: '문장', text: "After weeks without rain, the farmer's crop was ___, not enough to fill one basket.", cue: [], a: 't:meager', x: ["t:abundant", "t:varied", "t:timely"], why: "not enough: 너무 적어요.", ko: "몇 주 동안 비가 오지 않아 농부의 수확은 ( ), 바구니 하나도 채우지 못했다." },
  { id: 't:s9', test: true, sent: true, kind: '문장', text: "Having been tricked once before, Leo was ___ of the stranger's offer.", cue: [], a: 't:wary', x: ["t:delighted", "t:indifferent", "t:obedient"], why: "tricked once before: 속은 적이 있어 조심해요.", ko: "전에 한 번 속은 적이 있어서, 리오는 낯선 사람의 제안을 ( )." },
  { id: 't:s10', test: true, sent: true, kind: '문장', text: "Nina's practice times were ___: every day she finished the race in almost exactly four minutes.", cue: [], a: 't:consistent', x: ["t:incomplete", "t:deceptive", "t:accidental"], why: "every day, almost exactly: 날마다 거의 같아요.", ko: "니나의 연습 기록은 ( ): 날마다 거의 정확히 4분에 경주를 마쳤다." },
  { id: 't:s11', test: true, sent: true, kind: '문장', text: "No one planned the dance; it was a ___ celebration that began when the music started.", cue: [], a: 't:spontaneous', x: ["t:muted", "t:rehearsed", "t:reluctant"], why: "No one planned: 계획 없이 저절로 시작됐어요.", ko: "아무도 그 춤을 계획하지 않았다. 음악이 시작되자 벌어진 ( ) 축하였다." },
  { id: 't:s12', test: true, sent: true, kind: '문장', text: "A watchmaker must be ___, because a part that is even slightly too large will not fit.", cue: [], a: 't:precise', x: ["t:flexible", "t:generous", "t:approximate"], why: "even slightly: 조금만 달라도 안 맞아요.", ko: "시계 만드는 사람은 ( ) 한다. 부품이 조금만 커도 맞지 않기 때문이다." },
  { id: 't:s13', test: true, sent: true, kind: '문장', text: "Although he was proud of winning, Ben stayed ___ and only smiled quietly.", cue: [], a: 't:reserved', x: ["t:confused", "t:boastful", "t:reckless"], why: "Although, only smiled quietly: 기분을 크게 드러내지 않아요.", ko: "벤은 이겨서 자랑스러웠지만, ( ) 모습으로 조용히 웃기만 했다." },
  { id: 't:s14', test: true, sent: true, kind: '문장', text: "The coach was ___ to new ideas and tried every plan the players suggested.", cue: [], a: 't:receptive', x: ["t:indifferent", "t:unaware", "t:resistant"], why: "tried every plan: 의견을 모두 받아들여요.", ko: "감독은 새로운 생각에 ( )이어서, 선수들이 낸 계획을 모두 해 보았다." },
  { id: 't:s15', test: true, sent: true, kind: '문장', text: "The story seemed ___ because three people who had never met described the same event.", cue: [], a: 't:credible', x: ["t:ordinary", "t:incomplete", "t:exaggerated"], why: "서로 모르는 세 사람의 말이 같아 믿을 만해요.", ko: "한 번도 만난 적 없는 세 사람이 같은 일을 말했기 때문에 그 이야기는 ( ) 보였다." },
  { id: 't:s16', test: true, sent: true, kind: '문장', text: "The librarian was ___, checking each shelf in order and writing down every missing book.", cue: [], a: 't:methodical', x: ["t:improvised", "t:hasty", "t:casual"], why: "in order, every: 차례대로 빠짐없이 해요.", ko: "사서는 ( )이어서, 책장을 차례대로 살피고 없어진 책을 모두 적었다." },
  { id: 't:s17', test: true, sent: true, kind: '문장', text: "When the tent pole broke, ___ Ana used a tree branch to hold up the roof.", cue: [], a: 't:resourceful', x: ["t:stubborn", "t:inexperienced", "t:fortunate"], why: "used a tree branch: 있는 것으로 문제를 풀어요.", ko: "텐트 기둥이 부러지자, ( ) 애나는 나뭇가지로 지붕을 받쳤다." },
  { id: 't:s18', test: true, sent: true, kind: '문장', text: "The bridge was only ___; workers took it down as soon as the new one opened.", cue: [], a: 't:temporary', x: ["t:permanent", "t:unanimous", "t:ceremonial"], why: "took it down: 잠깐만 쓰고 없앴어요.", ko: "그 다리는 ( ) 것일 뿐이었다. 새 다리가 열리자마자 일꾼들이 철거했다." },
  { id: 't:s19', test: true, sent: true, kind: '문장', text: "A good referee must be ___ and treat both teams the same way.", cue: [], a: 't:impartial', x: ["t:suspicious", "t:competitive", "t:stubborn"], why: "the same way: 어느 편도 들지 않아요.", ko: "좋은 심판은 ( ) 하고 두 팀을 똑같이 대해야 한다." },
  { id: 't:s20', test: true, sent: true, kind: '문장', text: "The ___ branch bent almost to the ground but did not break.", cue: [], a: 't:flexible', x: ["t:fragile", "t:antiquated", "t:timely"], why: "bent, did not break: 휘어도 부러지지 않아요.", ko: "그 ( ) 나뭇가지는 땅에 닿을 만큼 휘었지만 부러지지 않았다." },
  { id: 't:s21', test: true, sent: true, kind: '문장', text: "Please carry the glass vase carefully, because it is very ___.", cue: [], a: 't:fragile', x: ["t:flexible", "t:timely", "t:routine"], why: "glass, carefully: 깨지기 쉬워요.", ko: "그 유리 꽃병은 아주 ( ) 조심해서 옮겨 주세요." },
  { id: 't:s22', test: true, sent: true, kind: '문장', text: "The poem was so ___ that even the teacher could not explain what it meant.", cue: [], a: 't:obscure', x: ["t:pleasant", "t:timely", "t:ordinary"], why: "could not explain: 뜻이 분명하지 않아요.", ko: "그 시는 너무 ( ) 선생님도 무슨 뜻인지 설명하지 못했다." },
  { id: 't:s23', test: true, sent: true, kind: '문장', text: "The speaker's ___ talk made the same point over and over again.", cue: [], a: 't:repetitive', x: ["t:succinct", "t:receptive", "t:varied"], why: "over and over again: 같은 말을 되풀이해요.", ko: "그 연설자의 ( ) 이야기는 같은 말을 하고 또 했다." },
  { id: 't:s24', test: true, sent: true, kind: '문장', text: "Tim did not mean to break the cup; it was ___.", cue: [], a: 't:accidental', x: ["t:rehearsed", "t:precise", "t:methodical"], why: "did not mean to: 일부러 한 일이 아니에요.", ko: "팀은 컵을 깨려고 한 것이 아니었다. 그것은 ( ) 일이었다." },
  { id: 't:s25', test: true, sent: true, kind: '문장', text: "The guard grew ___ when the visitor tried to hide something behind his back.", cue: [], a: 't:suspicious', x: ["t:delighted", "t:indifferent", "t:generous"], why: "hide something: 숨기는 것이 있어 의심해요.", ko: "방문객이 등 뒤에 무언가를 숨기려 하자 경비원은 ( ) 되었다." },
  { id: 't:s26', test: true, sent: true, kind: '문장', text: "Food was ___ at the feast, and everyone took some home.", cue: [], a: 't:abundant', x: ["t:meager", "t:incomplete", "t:uncertain"], why: "took some home: 남을 만큼 많았어요.", ko: "잔치에 음식이 ( ), 모두가 조금씩 집에 가져갔다." },
  { id: 't:s27', test: true, sent: true, kind: '문장', text: "The fire alarm gave a ___ warning, so everyone got out before the fire spread.", cue: [], a: 't:timely', x: ["t:deceptive", "t:muted", "t:fragile"], why: "before the fire spread: 늦지 않게 알려 줬어요.", ko: "화재경보기가 ( ) 경고를 해 주어, 불이 번지기 전에 모두 나왔다." },
  { id: 't:s28', test: true, sent: true, kind: '문장', text: "The box looked big, but its size was ___: there was only one small ring inside.", cue: [], a: 't:deceptive', x: ["t:precise", "t:credible", "t:consistent"], why: "looked big, but: 겉모습이 실제와 달라요.", ko: "상자는 커 보였지만 그 크기는 ( ) 것이었다. 안에는 작은 반지 하나뿐이었다." },
  { id: 't:s29', test: true, sent: true, kind: '문장', text: "Their play was ___; the actors had no script and made up every line.", cue: [], a: 't:improvised', x: ["t:rehearsed", "t:routine", "t:antiquated"], why: "no script, made up: 그 자리에서 지어냈어요.", ko: "그들의 연극은 ( )이었다. 배우들은 대본 없이 모든 대사를 지어냈다." },
  { id: 't:s30', test: true, sent: true, kind: '문장', text: "Buying a car without even looking at it was a ___ decision.", cue: [], a: 't:hasty', x: ["t:methodical", "t:cautious", "t:routine"], why: "without even looking: 너무 급하게 정했어요.", ko: "차를 보지도 않고 산 것은 ( ) 결정이었다." },
  { id: 't:s31', test: true, sent: true, kind: '문장', text: "He was so ___ that he refused to change his plan even when everyone showed him it was wrong.", cue: [], a: 't:stubborn', x: ["t:receptive", "t:obedient", "t:flexible"], why: "refused to change: 생각을 바꾸지 않아요.", ko: "그는 너무 ( ) 모두가 틀렸다고 보여 줘도 계획을 바꾸지 않았다." },
  { id: 't:s32', test: true, sent: true, kind: '문장', text: "The fisherman's story was ___: the fish he called \"as big as a boat\" was only as long as his hand.", cue: [], a: 't:exaggerated', x: ["t:credible", "t:precise", "t:consistent"], why: "as big as a boat, only: 실제보다 크게 말했어요.", ko: "어부의 이야기는 ( ) 것이었다. \"배만큼 크다\"던 물고기는 손바닥 길이밖에 안 됐다." },
  { id: 't:s33', test: true, sent: true, kind: '문장', text: "Mia was completely ___ of the surprise party until she opened the door.", cue: [], a: 't:unaware', x: ["t:resistant", "t:receptive", "t:reserved"], why: "surprise, until: 그때까지 몰랐어요.", ko: "미아는 문을 열 때까지 깜짝 파티를 전혀 ( )." },
  { id: 't:s34', test: true, sent: true, kind: '문장', text: "On her first day at the bakery, Kate was ___ and did not know how to use the oven.", cue: [], a: 't:inexperienced', x: ["t:methodical", "t:boastful", "t:versatile"], why: "first day, did not know: 아직 해 본 적이 없어요.", ko: "빵집에 나온 첫날, 케이트는 ( ) 오븐 쓰는 법을 몰랐다." },
  // 시험 인쇄물 Q1~20. 인쇄물에는 정답 표시가 없어, Easy English와 뜻을 보고 정답(a)을 정했다.
  { id: 't:q1', test: true, kind: '동의어', cue: ['t:amend'], a: 't:revise', x: ['t:announce', 't:copy', 't:reject'] },
  { id: 't:q2', test: true, kind: '동의어', cue: ['t:ravage'], a: 't:devastate', x: ['t:inspect', 't:organize', 't:protect'] },
  { id: 't:q3', test: true, kind: '동의어', cue: ['t:rebuke'], a: 't:scold', x: ['t:amuse', 't:assist', 't:question'] },
  { id: 't:q4', test: true, kind: '동의어', cue: ['t:sparse'], a: 't:scant', x: ['t:crowded', 't:fertile', 't:orderly'] },
  { id: 't:q5', test: true, kind: '동의어', cue: ['t:abridge'], a: 't:shorten', x: ['t:expand', 't:praise', 't:translate'] },
  { id: 't:q6', test: true, kind: '동의어', cue: ['t:callous'], a: 't:insensitive', x: ['t:cautious', 't:cheerful', 't:obedient'] },
  { id: 't:q7', test: true, kind: '동의어', cue: ['t:cryptic'], a: 't:puzzling', x: ['t:celebrated', 't:nearby', 't:polished'] },
  { id: 't:q8', test: true, kind: '동의어', cue: ['t:discern'], a: 't:detect', x: ['t:ignore', 't:repair', 't:summarize'] },
  { id: 't:q9', test: true, kind: '동의어', cue: ['t:fervent'], a: 't:passionate', x: ['t:doubtful', 't:ordinary', 't:private'] },
  { id: 't:q10', test: true, kind: '동의어', cue: ['t:restore'], a: 't:repair', x: ['t:observe', 't:remove', 't:replace'] },
  { id: 't:q11', test: true, kind: '동의어', cue: ['t:discreet'], a: 't:tactful', x: ['t:noisy', 't:obvious', 't:reckless'] },
  { id: 't:q12', test: true, kind: '동의어', cue: ['t:mitigate'], a: 't:alleviate', x: ['t:examine', 't:intensify', 't:predict'] },
  { id: 't:q13', test: true, kind: '동의어', cue: ['t:destitute'], a: 't:impoverished', x: ['t:crowded', 't:grateful', 't:wealthy'] },
  { id: 't:q14', test: true, kind: '동의어', cue: ['t:intricate'], a: 't:complex', x: ['t:brief', 't:fragile', 't:ordinary'] },
  { id: 't:q15', test: true, kind: '동의어', cue: ['t:negligent'], a: 't:careless', x: ['t:alert', 't:generous', 't:patient'] },
  { id: 't:q16', test: true, kind: '동의어', cue: ['t:reluctant'], a: 't:disinclined', x: ['t:certain', 't:cheerful', 't:eager'] },
  { id: 't:q17', test: true, kind: '동의어', cue: ['t:tentative'], a: 't:provisional', x: ['t:confident', 't:exact', 't:permanent'] },
  { id: 't:q18', test: true, kind: '동의어', cue: ['t:benevolent'], a: 't:kindhearted', x: ['t:cautious', 't:strict', 't:wealthy'] },
  { id: 't:q19', test: true, kind: '동의어', cue: ['t:inevitable'], a: 't:unavoidable', x: ['t:distant', 't:preventable', 't:uncertain'] },
  { id: 't:q20', test: true, kind: '동의어', cue: ['t:superficial'], a: 't:shallow', x: ['t:hidden', 't:permanent', 't:thorough'] },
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
// 수학과 숙제에는 영어 단어장과 뜻풀이가 다른 단어가 있어 id 앞에 m:, h:, c:(비교)를 붙여 구분한다.
const WORDS = {};
for (const s of SETS) {
  s.ids = [...new Set(s.words.trim().split('\n').map(line => {
    const [en, ko, group, ex, note, easy] = line.split('|');
    const pre = s.math ? 'm:' : s.cmp ? 'c:' : s.hw ? 'h:' : s.test ? 't:' : '', id = pre + en;
    if (ko) WORDS[id] = { en, ko, group: s.cmp ? '' : group || '', pair: s.cmp ? pre + group : '', ex: ex ? ex.split(', ') : [], note: note || '', easy: easy || '', affix: !!s.affix, phrase: !!s.phrase, subj: s.math ? 'math' : s.hw ? 'hw' : s.test ? 'test' : 'en', set: s.id };
    return id;
  }))];
}
// 시험 단어를 외울 때 같은 뜻 짝을 함께 보여 준다.
for (const p of PROBLEMS.filter(p => p.test && !p.sent)) for (const [x, y] of [[p.cue[0], p.a], [p.a, p.cue[0]]]) WORDS[x].note = `같은 뜻: ${WORDS[y].en} ${WORDS[y].ko}`;
// 비슷한 말과 반대말. 인쇄물에 반대 화살표로 적힌 짝과, 뜻을 보고 고른 짝이다.
const addNote = (x, label, y) => { const w = WORDS['t:' + x], o = WORDS['t:' + y]; w.note += `${w.note ? '. ' : ''}${label}: ${o.en} ${o.ko}`; };
for (const [x, y] of [["meager", "scant"], ["precise", "exact"], ["temporary", "provisional"], ["wary", "cautious"], ["costly", "expensive"], ["succinct", "brief"], ["routine", "ordinary"], ["obscure", "cryptic"]]) { addNote(x, '비슷한 말', y); addNote(y, '비슷한 말', x); }
for (const [x, y] of [["sparse", "crowded"], ["impoverished", "wealthy"], ["temporary", "permanent"], ["abundant", "meager"], ["cooperative", "competitive"], ["receptive", "resistant"], ["precise", "approximate"], ["spontaneous", "rehearsed"], ["reserved", "boastful"], ["expand", "shorten"]]) { addNote(x, '반대말', y); addNote(y, '반대말', x); }
WORDS['t:ordinary'].note += '. 반대말: extraordinary 비범한';

// 시험 문제(Verbal Reasoning): 문제마다 A~D 순서의 보기, 정답, 이유, 해석. 정답은 시험지에 없어 뜻과 문맥으로 정했다.
// 문장 완성 18~20번은 보기가 사진에 없어 넣지 않았다.
const SHEET = [
  ...PROBLEMS.filter(p => p.test && !p.sent).map((p, i) => ({ id: `1-${i + 1}`, n: i + 1, part: 1, opts: [p.a, ...p.x].sort(), a: p.a, cue: p.cue, why: '', text: '', ko: '' })),
  { id: '2-1', n: 1, part: 2, opts: ["t:unanimous", "t:disputed", "t:temporary", "t:uncertain"], a: 't:unanimous', cue: [], why: "위원이 모두 찬성했으니 만장일치예요.", text: "Since every panel member voted for the proposal, the decision was ___.", ko: "모든 위원이 그 제안에 찬성했으므로, 결정은 만장일치였다." },
  { id: '2-2', n: 2, part: 2, opts: ["t:premature", "t:ceremonial", "t:impartial", "t:routine"], a: 't:premature', cue: [], why: "투표용지를 다 세기 전이라 너무 일러요.", text: "Before all the ballots had been counted, declaring a winner would have been ___.", ko: "투표용지를 다 세기 전에 승자를 발표했다면 너무 일렀을 것이다." },
  { id: '2-3', n: 3, part: 2, opts: ["t:flexible", "t:antiquated", "t:convenient", "t:costly"], a: 't:antiquated', cue: [], why: "검색되는 온라인 자료가 생겨 옛 카드 목록은 구식이 됐어요.", text: "After the school adopted a searchable online database, the old card catalog became ___.", ko: "학교가 검색되는 온라인 자료를 쓰기 시작하자, 옛 카드 목록은 구식이 되었다." },
  { id: '2-4', n: 4, part: 2, opts: ["t:versatile", "t:fragile", "t:decorative", "t:expensive"], a: 't:versatile', cue: [], why: "자르고, 따고, 조이는 여러 일을 하니 다용도예요.", text: "The compact tool could slice rope, open cans, and tighten screws, making it unusually ___.", ko: "그 작은 도구는 밧줄을 자르고, 캔을 따고, 나사를 조일 수 있어서 유난히 쓸모가 많았다." },
  { id: '2-5', n: 5, part: 2, opts: ["t:obscure", "t:succinct", "t:repetitive", "t:speculative"], a: 't:succinct', cue: [], why: "핵심만 두 문단에 담고 군더더기가 없으니 간결해요.", text: "The summary was ___, covering the essential findings in two focused paragraphs without unnecessary details.", ko: "그 요약은 간결해서, 불필요한 내용 없이 중요한 결과를 두 문단에 담았다." },
  { id: '2-6', n: 6, part: 2, opts: ["t:pleasant", "t:subtle", "t:accidental", "t:dramatic"], a: 't:subtle', cue: [], why: "그 곡을 잘 아는 사람만 알아챘으니 미묘한 변화예요.", text: "The change in the melody was so ___ that only listeners familiar with the piece noticed it.", ko: "멜로디의 변화가 너무 미묘해서, 그 곡을 잘 아는 사람만 알아챘다." },
  { id: '2-7', n: 7, part: 2, opts: ["t:suspicious", "t:silent", "t:competitive", "t:cooperative"], a: 't:cooperative', cue: [], why: "목표가 같아지고 일을 공평하게 나눴으니 협력적이에요.", text: "Once the former rivals agreed on a shared goal, they became ___ and divided the work fairly.", ko: "예전의 경쟁자들은 같은 목표에 뜻을 모으자, 서로 협력하며 일을 공평하게 나누었다." },
  { id: '2-8', n: 8, part: 2, opts: ["t:abundant", "t:varied", "t:timely", "t:meager"], a: 't:meager', cue: [], why: "겨우 겨울을 날 만큼이니 수확이 빈약해요.", text: "The long drought left the village with a ___ harvest, barely enough food to last through winter.", ko: "긴 가뭄으로 마을의 수확은 빈약해서, 겨우 겨울을 날 만큼의 식량뿐이었다." },
  { id: '2-9', n: 9, part: 2, opts: ["t:wary", "t:delighted", "t:indifferent", "t:obedient"], a: 't:wary', cue: [], why: "출처를 모르는 소문이라 증거가 나올 때까지 경계해요.", text: "Since the surprising rumor came from no identifiable source, Maya remained ___ until reliable evidence appeared.", ko: "그 놀라운 소문은 출처를 알 수 없어서, 마야는 믿을 만한 증거가 나올 때까지 경계했다." },
  { id: '2-10', n: 10, part: 2, opts: ["t:incomplete", "t:consistent", "t:deceptive", "t:accidental"], a: 't:consistent', cue: [], why: "세 번 잰 값의 차이가 아주 작으니 일관돼요.", text: "Because the measurements from three trials differed by less than one unit, the results were remarkably ___.", ko: "세 번 잰 값의 차이가 한 단위도 안 되어서, 결과는 놀랄 만큼 일관되었다." },
  { id: '2-11', n: 11, part: 2, opts: ["t:spontaneous", "t:muted", "t:rehearsed", "t:reluctant"], a: 't:spontaneous', cue: [], why: "알림이나 신호 없이 저절로 나온 환호예요.", text: "When the underdog scored the final point, the crowd's cheers were ___; no announcement or signal was needed.", ko: "질 것 같던 팀이 마지막 점수를 내자 관중의 환호가 저절로 터졌다. 안내나 신호는 필요 없었다." },
  { id: '2-12', n: 12, part: 2, opts: ["t:flexible", "t:generous", "t:precise", "t:approximate"], a: 't:precise', cue: [], why: "틈 없이 맞아야 하니 치수가 정밀해야 해요.", text: "Because the wooden pieces had to fit together without any gaps, the carpenter's measurements needed to be ___.", ko: "나무 조각들이 틈 없이 맞아야 했기 때문에, 목수의 치수는 정밀해야 했다." },
  { id: '2-13', n: 13, part: 2, opts: ["t:reserved", "t:confused", "t:boastful", "t:reckless"], a: 't:reserved', cue: [], why: "기쁘지만 들뜬 연설 대신 짧게 인사만 했으니 차분해요.", text: "Though clearly pleased by the award, Omar remained ___, offering a brief thank-you instead of an excited speech.", ko: "오마르는 상을 받아 분명히 기뻤지만, 들뜬 연설 대신 짧게 감사 인사만 하며 차분했다." },
  { id: '2-14', n: 14, part: 2, opts: ["t:indifferent", "t:receptive", "t:unaware", "t:resistant"], a: 't:receptive', cue: [], why: "의견을 듣고 여러 문단을 고쳤으니 수용적이에요.", text: "Although the editor liked the first draft, she was ___ to feedback and revised several paragraphs after the discussion.", ko: "편집자는 첫 원고가 마음에 들었지만, 의견을 잘 받아들여 의논한 뒤 여러 문단을 고쳤다." },
  { id: '2-15', n: 15, part: 2, opts: ["t:ordinary", "t:incomplete", "t:exaggerated", "t:credible"], a: 't:credible', cue: [], why: "날짜가 있는 사진과 영수증이 있어 믿을 만해요.", text: "Because the witness supported her account with dated photographs and receipts, investigators considered it ___ rather than doubtful.", ko: "목격자가 날짜가 있는 사진과 영수증으로 자기 말을 뒷받침해서, 조사관들은 그 말을 의심스럽기보다 믿을 만하다고 보았다." },
  { id: '2-16', n: 16, part: 2, opts: ["t:methodical", "t:improvised", "t:hasty", "t:casual"], a: 't:methodical', cue: [], why: "병마다 차례로 이름표를 붙이니 체계적이에요.", text: "To avoid misplacing the specimens, the laboratory assistant followed a ___ routine, labeling each vial before opening the next one.", ko: "표본을 잃어버리지 않으려고 실험실 조수는 체계적인 순서를 따라, 다음 병을 열기 전에 병마다 이름표를 붙였다." },
  { id: '2-17', n: 17, part: 2, opts: ["t:stubborn", "t:resourceful", "t:inexperienced", "t:fortunate"], a: 't:resourceful', cue: [], why: "철사와 나무 조각으로 도구를 만들었으니 수완이 있어요.", text: "With the usual tools unavailable, Mina fashioned a working clamp from wire and scrap wood, showing that she was highly ___.", ko: "평소 쓰던 도구가 없자 미나는 철사와 나무 조각으로 쓸 수 있는 죔쇠를 만들어, 수완이 아주 좋다는 것을 보여 주었다." },
];

// 인터뷰 연습: 수업 계획에 있는 주제 다섯 개. 질문 문장은 주제에 맞춰 새로 지었다.
const TALKS = [
  { id: 'i1', name: '자기소개', q: 'Please tell me about yourself.', ko: '자기소개를 해 주세요.' },
  { id: 'i2', name: '좋아하는 과목과 이유', q: 'What is your favorite subject, and why?', ko: '가장 좋아하는 과목은 무엇이고, 왜 좋아하나요?' },
  { id: 'i3', name: '취미', q: 'What do you like to do in your free time?', ko: '시간이 날 때 무엇을 하기 좋아하나요?' },
  { id: 'i4', name: '학교에 오고 싶은 이유', q: 'Why do you want to come to our school?', ko: '왜 우리 학교에 오고 싶나요?' },
  { id: 'i5', name: '어려운 점과 노력하는 점', q: 'What is difficult for you, and how are you working on it?', ko: '어려운 점은 무엇이고, 어떻게 노력하고 있나요?' },
];
