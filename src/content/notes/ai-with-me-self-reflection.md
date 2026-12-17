---
title: AI와 함께 알아가는 나
category: Note
summary: >-
  개인 일기에서 임상 기록까지, 자기성찰을 돕는 인간–AI 상호작용 연구.
  DiaryMate와 MindfulDiary 두 현장 연구를 통해 살펴본 자기성찰과 인간 주도성의 조건.
authors:
  - Taewan Kim
tags:
  - HCI
  - Self-Reflection
  - DiaryMate
  - MindfulDiary
date: 2026-12-09
readingTime: 12 min read
coverImage: /images/notes/ai-self-reflection/fig-2.png
coverAlt: DiaryMate 일기 작성 인터페이스
draft: false
---

<p><strong>발표 슬라이드</strong>: <a href="https://www.figma.com/deck/AZ4WHm1DPu2l4xpMjaV38q" target="_blank" rel="noopener">Figma에서 보기</a></p>

## 1. 연구 배경과 문제의식

<blockquote><em>“네가 나에 대해 아는 모든 걸로 이 방을 가득 채워 봐, 좀 과장해서.”</em></blockquote>
<p>얼마 전 SNS와 온라인 커뮤니티에서 크게 유행한 생성형 AI 프롬프트다. 빈 방 사진 한 장을 올린 뒤 그동안 챗봇과 나눈 대화 기록을 바탕으로 ‘나를 상징하는 방’을 채워 달라고 하면, 사람마다 전혀 다른 분위기의 공간과 소품들이 이미지로 만들어진다(그림 1). 거실 한가운데 수영장이 생기거나 벽면 가득 책과 사진이 채워진 결과를 공유하며 사람들은 “나보다 나를 더 잘 안다”고 반응하곤 한다. 이처럼 요즘 사람들은 대규모 언어모델(LLM)과 대화하며 자신의 지난 모습이나 성향을 돌아보기도 하고, 마음이 힘들 때 직접 조언을 구하기도 한다. 실제로 2024년 미국의 12~21세 청소년·청년 1,058명을 조사한 연구에서는 슬프거나 화가 나거나 불안할 때 생성형 AI에게 조언이나 도움을 구한 적이 있다는 응답이 13.1%에 달했다 (McBain et al., 2025).</p>
<figure><img src="/images/notes/ai-self-reflection/fig-1.jpg" alt="그림 1. 대화 기록을 바탕으로 빈 방을 채워 달라는 SNS 유행 프롬프트와 공유 사례"><figcaption>그림 1. SNS에서 유행한 ‘나에 대해 아는 모든 걸로 방 채우기’ 프롬프트(A)와 실제 사용자들이 공유한 생성 결과 사례(B). 같은 빈 방에서 출발하더라도 그동안 AI와 나눈 대화에서 어떤 단서가 선택되느냐에 따라 전혀 다른 공간과 물건이 배치된다.</figcaption></figure>
<p>그런데 그 방 안의 물건들은 어떤 기준으로 골라진 것일까. 내가 무심코 남겼던 수많은 말 가운데 어떤 단서는 방 한가운데 놓이고, 어떤 단서는 빠진다. AI가 지난 대화에서 특정 표현을 골라 “당신은 이런 특징이 있다”고 설명해 주면, 나 역시 그 말을 단서 삼아 내 경험을 다시 읽게 된다. 그렇다면 AI의 이런 개입은 언제 내가 미처 보지 못했던 내 모습을 발견하게 하고, 언제 내 생각과 감정을 한쪽으로 끌고 갈까?</p>
<p>나는 인간–컴퓨터 상호작용(HCI) 분야 안에서 인간–AI 상호작용(HAI)을 연구해 왔다. 사람들이 일상이나 진료 현장에서 실제로 쓸 수 있는 AI 도구를 만들고, 일정 기간 현장에 배포해 그 도구가 사람의 회상과 자기표현, 나아가 타인과의 대화에 어떻게 관여하는지 관찰하는 연구다. 이번 발제에서는 ‘일기 쓰기’라는 구체적인 성찰 활동을 중심으로 동료 연구자들과 함께 진행한 두 연구를 소개하고, 기술이 발전할수록 자기성찰에서 인간의 역할이 어떠해야 하는지 이야기해 보고자 한다.</p>

---


### 1.1 자기성찰과 행복의 관계

<p>자기성찰은 이미 겪은 일을 다시 살펴보며 다음 판단에 쓸 수 있는 이해를 얻는 과정이다. 존 듀이(John Dewey)는 경험에서 배움이 일어나려면 자신이 한 일과 그 뒤에 일어난 결과 사이의 관계를 살펴야 한다고 보았다 (Dewey, 1916). 나는 학위논문에서 이 관점을 빌려 성찰을 ‘경험을 지능으로 바꾸는 과정’이라고 정리했다 (Kim, 2024). 여기서 지능이란 지난 경험에서 파악한 맥락을 바탕으로 다음번 비슷한 상황에서 어떻게 행동할지 판단하는 힘을 뜻한다.</p>
<p>행복과 심리적 안녕을 다루는 자리에서 성찰을 이야기하는 이유도 여기에 있다. 한 주를 돌아보며 그저 ‘만족스러웠다’고 느끼는 데서 한 걸음 더 들어가, 어떤 관계에서 힘을 얻었고 무엇에 시간을 쓸 때 보람을 느꼈는지 구체적으로 알게 되면 다음 주에 무엇을 위해 시간을 낼지도 달라질 수 있다. 심리학자 캐럴 리프(Carol Ryff) 역시 좋은 관계를 맺고 자기 삶의 방향을 스스로 정하는 능력을 심리적 안녕의 중요한 요소로 보았다 (Ryff, 1989). AI가 우리가 돌아볼 경험을 고르고 표현하는 데 관여한다면, 결국 자신에게 무엇이 중요한지 알아차리고 다음 선택을 준비하는 과정에도 관여하게 된다.</p>

### 1.2 생성형 AI와 글쓰기 연구

<p>LLM과 함께 글을 쓰는 연구는 그동안 주로 직무 문서나 에세이, 과학 글쓰기 같은 영역에서 활발히 진행되었다. 업무 글쓰기 실험에서는 AI 사용에 따라 작성 시간과 결과물에 뚜렷한 차이가 나타났다. 직무 관련 글쓰기 과제를 준 무작위 실험에서 ChatGPT를 쓴 집단은 작성 시간이 평균 40% 줄었고 평가 점수는 18% 높았으며 (Noy &amp; Zhang, 2023), 직원 성과평가 문안을 작성하는 실험에서도 ChatGPT와 함께 쓴 글(평균 약 290단어)이 혼자 쓴 글(평균 약 109단어)보다 훨씬 길었다 (Wu et al., 2025). 문장 후보를 요청해 골라 쓰는 CoAuthor 데이터의 문장 분석에서는 사람과 언어모델이 함께 쓴 문장의 철자·문법 오류가 적고 어휘 조합이 다양했으며 (Lee et al., 2022), 과학 글쓰기 도구 Sparks에서는 AI가 생성한 부정확한 설명을 보며 오히려 글쓴이가 독자의 오해 가능성을 미리 점검하기도 했다 (Gero et al., 2022).</p>
<p>반면 AI의 제안이 글쓴이의 생각이나 주체성에 미치는 영향을 살펴본 연구들은 조금 다른 지점을 짚는다.</p>
<ul><li><strong>관점과 태도에 미치는 영향</strong>: 1,506명이 소셜미디어의 사회적 영향에 관한 글을 쓴 실험에서, 연구진이 AI가 긍정적 또는 부정적 입장을 더 자주 제안하도록 설정하자 참가자들의 글 내용뿐 아니라 작성 직후 설문에서 답한 본인의 태도까지 AI가 제시한 방향으로 기울었다 (Jakesch et al., 2023).</li><li><strong>개입 방식과 저자성(Authorship)</strong>: 모바일 글쓰기에서 사용자가 문구 후보 목록 중 하나를 고르는 방식과 AI가 본문에 단어를 자동으로 계속 이어 쓰는 방식을 비교한 결과, 두 방식 모두 글은 길어졌지만 자동으로 문장이 이어질 때는 ‘내가 글을 쓰고 있다’는 감각이 낮았고 작성 중 백스페이스를 더 많이 사용했다 (Lehmann et al., 2022). 후보 목록에서는 문장을 넣기 전에 골라 보지만, 연속 생성에서는 본문에 들어온 표현을 읽고 지우게 되어 AI 표현을 검토하는 시점에 차이가 있다.</li></ul>
<p>업무 문서와 달리 일기는 바깥에 정해진 정답이 없고, 자신의 사적인 기억과 감정을 돌아보는 것 자체가 목적이다. 일기에서 어떤 표현을 고르느냐에 따라 그날 겪은 일을 어떻게 기억하고 의미를 부여할지가 달라진다. 그렇다면 이 사적인 글쓰기에 LLM이 들어올 때 사람은 어떤 도움을 받고 어떤 부작용을 겪을까?</p>

### 1.3 탐색적 연구에서 임상 적용으로: 두 일기 연구의 흐름

<p>이 질문을 다루기 위해 진행한 두 연구는 먼저 개인 일기에서 AI가 미치는 영향을 탐색적으로 이해하고, 그 발견을 바탕으로 실용적인 활용 사례로 발전시킨 흐름을 담고 있다.</p>
<ol><li><strong>DiaryMate — 개인 일기에서의 탐색적 연구</strong> (Kim, Shin, et al., 2024): 먼저 사람들이 사적이고 회고적인 일기를 쓸 때 LLM의 문장 제안이 어떤 영향을 미치는지 살펴보았다. 도구를 현장에 배포해 본 결과, 다양한 문장 후보가 시야를 넓혀 주는 순기능도 있었지만 ‘일기를 대신 써 주는’ 접근이 자칫 원래 내 감정을 잊고 AI의 표현을 따라가게 만드는 부작용으로 이어진다는 점을 확인했다.</li><li><strong>MindfulDiary — 임상 현장으로 확장한 실용적 설계</strong> (Kim, Bae, et al., 2024): 앞선 연구의 발견을 바탕으로, AI가 문장을 대신 써 주며 감정을 끌고 가는 위험을 줄이면서 실제 현장에서 더 분명한 실용적 가치를 낼 수 있는 방향을 고민했다. 그렇게 찾은 현장이 혼자 글을 시작하기 버거워하는 정신건강의학과 외래 환자들의 일상 기록이었다. 여기서는 AI의 역할을 ‘문장 작성’이 아니라 <strong>‘후속 질문’</strong>으로 바꾸어 환자 스스로 자기 경험을 말로 풀어내게 하고, 이를 진료실의 의사소통과 연결했다.</li></ol>

---


## 2. DiaryMate — 개인 일기에서 AI 문장 제안의 역할 탐색


### 2.1 도구 설계와 현장 연구

<p>혼자 일기를 쓸 때는 오늘 있었던 일을 떠올린 뒤에도 첫 문장을 어떻게 시작할지, 막연한 기분을 어떤 단어로 적을지 막막할 때가 많다. <strong>DiaryMate</strong>는 이런 순간에 사용자가 원할 때 AI에게 문장 후보를 요청해 받아 볼 수 있는 기술 프로브(technology probe) 성격의 웹 일기장이다.</p>
<ul><li><strong>키워드로 문장 만들기</strong>: 몇 개의 키워드를 입력하면 이를 바탕으로 시작 문장 후보(최대 5개)를 생성한다.</li><li><strong>다음 문장 추천받기</strong>: 지금까지 작성한 일기 내용을 읽고 이어질 다음 문장 후보(최대 5개)를 제안한다.</li></ul>
<figure><img src="/images/notes/ai-self-reflection/fig-2.png" alt="그림 2. DiaryMate의 일기 작성 인터페이스"><figcaption>그림 2. DiaryMate의 핵심 화면. 왼쪽 에디터에서 일기를 작성하면서 필요할 때 오른쪽 패널에서 (A) 키워드로 문장 만들기 또는 (B) 다음 문장 추천받기를 요청할 수 있으며, 슬라이더로 평범한 문장과 독특한 문장 사이의 생성 성향(temperature)을 조절해 최대 5개의 후보를 받아 본다.</figcaption></figure>
<p>우리는 대학생·대학원생 24명이 10일 동안 일상에서 이 도구로 일기를 쓰도록 하고, 시스템 사용 로그와 사후 심층 인터뷰를 통해 사람들이 언제 AI 문장을 찾고 어떻게 받아들이는지 분석했다.</p>

### 2.2 사용 기록: 채택한 문장보다 ‘요청하고 비교하는 과정’과 맞닿은 일기 분량

<p>10일 동안 참여자 24명은 총 215편의 일기를 썼고, 문장 생성 기능을 총 932회 요청했다. 그중 후보 문장을 실제로 선택해 일기에 넣은 경우는 434회(46.6%)였고, 나머지 498회는 제안된 다섯 문장을 읽어 보고도 아무 문장도 가져오지 않은 채 넘어갔다.</p>
<p>로그 데이터를 분석했을 때 흥미로웠던 지점은 기능 사용과 일기 길이의 관계였다.</p>
<figure><img src="/images/notes/ai-self-reflection/fig-3.png" alt="그림 3. AI 문장 제안 요청(A) 및 채택(B)과 일기 길이의 관계"><figcaption>그림 3. AI 문장 제안 요청 횟수(A) 및 실제 채택 횟수(B)와 일기 길이(음절 수)의 상관관계. 검은 원은 ‘키워드로 문장 만들기’, 분홍 사각형은 ‘다음 문장 추천’을 나타낸다. 다음 문장 요청 횟수는 일기 길이와 유의한 양의 상관(r = .58, p = .003)을 보였으나, 실제 채택 횟수는 두 기능 모두 일기 길이와 유의한 상관이 없었다(키워드 r = −.23, p = .290; 다음 문장 r = .19, p = .378).</figcaption></figure>
<p>만약 AI가 문장을 대신 써 주는 편리함 때문에 일기가 길어졌다면, 후보 문장을 많이 채택한 사람일수록 일기가 길었을 것이다. 하지만 실제로 문장을 일기에 가져다 쓴 횟수와 일기 길이 사이에는 유의한 상관이 없었다(그림 3B). 반면 ‘다음 문장 추천’을 <strong>요청해 열어 본 횟수</strong>는 일기 길이와 뚜렷한 양의 상관을 보였다(그림 3A, <em>r</em> = .58, <em>p</em> = .003). 물론 긴 글을 쓰는 과정에서 요청할 기회가 많았을 수 있으므로 인과로 단정할 수는 없지만, 인터뷰와 함께 살펴보면 중요한 단서가 보인다. 많은 경우 참여자들에게 도움이 된 것은 문장을 그대로 가져다 쓰는 일 자체보다, 제안된 여러 문장을 읽고 내 기억과 비교해 보는 과정이었다.</p>
<p>평소 일기 습관에 따라서도 활용 방식이 조금 달랐다. 일기에 익숙하지 않은 참여자들은 첫 문장을 떼거나 막연한 감정을 단어로 옮기는 데 도움을 받았다고 한 반면, 평소 꾸준히 일기를 쓰던 참여자들은 여러 후보 문장을 자기 감정과 대조해 보며 내 마음에 더 가까운 표현을 찾는 참고 자료(사전 같은 역할)로 활용했다고 답했다.</p>

### 2.3 관점의 확장과 AI 표현에 이끌리는 과의존

<p>인터뷰에서는 문장 제안이 성찰을 돕는 방식과 오히려 방해하는 방식이 함께 드러났다.</p>
<p>긍정적인 면을 보면, 다양하고 예상 밖인 문장 후보들은 겪은 일을 여러 각도에서 다시 보게 해 주었다. 한 참여자(P23)는 추천된 다섯 문장을 읽을 때 <em>“마치 서로 다른 다섯 사람의 삶과 사고방식을 보는 것 같았다”</em>고 표현했다. 언어모델이 수많은 사람의 글을 학습했다는 점을 알기 때문에, AI의 문장을 ‘다른 사람이라면 이 상황을 이렇게 생각할 수도 있겠구나’ 하고 참고한 것이다. 실제로 내 생각이 남들도 흔히 하는 생각인지 궁금해서 키워드를 넣어 보고 비슷한 문장이 나오는지 확인해 봤다는 참여자(P15)도 있었다. 미처 말로 정리하지 못했던 마음을 알아차린 사례도 있었다. 길고양이 급식 봉사를 하던 참여자(P16)는 <em>‘고양이들이 건강하게 오래 살았으면 좋겠다’</em>는 추천 문장을 보고 자신도 마음속으로 그렇게 바라고 있었음을 새삼 깨달았다고 했다. 또한 읽는 상대가 사람이 아니라 기계이기 때문에 타인의 평가를 덜 의식하고 더 솔직하게 쓸 수 있었다는 의견(P04)도 있었다.</p>
<p>하지만 동시에 AI가 내놓은 표현과 감정에 생각이 끌려가는 <strong>과의존(over-reliance)</strong> 현상도 분명하게 관찰됐다.</p>
<ul><li><strong>생각 흐름의 끊김과 조기 마무리</strong>: 혼자 쓸 때는 무슨 말을 쓸지 계속 생각을 정리하던 참여자(P01)가, AI 기능을 누르고 문장들이 뜨기 시작하자 <em>“아무 생각도 하지 않고 화면만 보고 있는 나 자신을 발견했다”</em>고 말했다. 생각을 더 깊이 이어 가고 싶었는데 AI가 하루를 마무리하는 투의 문장을 제안해 거기서 글쓰기를 끝내 버렸다는 참여자(P15)도 있었다.</li><li><strong>원래 감정이 AI 표현으로 대체됨</strong>: 감정은 본래 말로 딱 잘라 규정하기 어렵다 보니, 매끄러운 AI 문장을 읽는 과정에서 처음 느꼈던 감정이 흐려지기도 했다. 한 참여자(P15)는 <em>“일기를 쓰기 전에는 분명 내 생각과 감정이 있었는데, AI 제안을 몇 개 읽고 나니 내 감정을 잊어버리고 AI가 말한 쪽을 따라갔다”</em>고 말했다.</li><li><strong>자기 이야기 같지 않은 느낌</strong>: 평소 혼자 쓰던 일기와 DiaryMate로 쓴 일기를 비교해 본 참여자(P10)는 완성된 일기를 다시 읽을 때 가끔 <em>“다른 사람의 이야기처럼 느껴졌다”</em>고 답했다.</li></ul>
<p>생리 신호에 서로 다른 감정 해석을 붙여 보여 준 선행 실험에서도 피드백의 표현 방식은 참가자의 감정 자기평가에 영향을 주었으며, 일부는 시스템이 자신이 모르는 정보를 안다고 여겨 원래 판단을 바꾸기도 했다 (Hollis et al., 2018). 사적인 일기에서도 AI가 그럴듯한 문장을 먼저 내밀면, 내 경험을 돌아보는 대신 AI의 표현에 내 기억을 맞추어 버리는 일이 일어날 수 있음을 보여 준다.</p>

### 2.4 내 말과 AI 말 구분하기

<p>참여자들 역시 일기의 주도권이 자신에게 있어야 한다는 점을 분명히 인식하고 있었다. 어떤 참여자(P20)는 AI가 객관적인 상황 묘사만 도울지 감정 표현까지 제안할지 직접 조절하고 싶어 했고, 한 참여자(P16)는 AI가 만든 문장을 일기에 넣을 때마다 직접 <strong>큰따옴표(<code>“ ”</code>)</strong>를 붙여 자신이 쓴 문장과 구분했다. <em>“AI 문장을 그대로 가져오면 베껴 쓴 느낌이 들어서 내가 쓴 일기 같지 않다”</em>는 이유였다.</p>
<p>DiaryMate를 통해 얻은 이 탐색적 결과는 다음 연구의 출발점이 되었다. AI가 문장을 대신 써 주는 방식은 글쓰기의 장벽을 낮춰 주지만, 동시에 사용자가 나도 모르게 AI의 감정 표현에 동조하게 만드는 위험을 안고 있었다. 그렇다면 이러한 부작용을 막으면서도 AI의 언어 능력을 실질적으로 가치 있게 쓸 수 있는 방법은 무엇일까? 우리의 답은 <strong>AI가 일기를 대신 써 주는 대신 질문을 건네 사용자가 스스로 자기 경험을 말하게 하는 것</strong>이었고, 이 접근이 가장 절실하게 필요한 현장으로 정신건강의학과 외래 진료를 택했다.</p>

---


## 3. MindfulDiary — 일기를 대신 쓰는 AI에서 질문으로 끌어내는 AI로


### 3.1 임상 현장의 문제의식과 대화형 일기 설계

<p>정신건강의학과 외래 진료에서는 진료와 진료 사이의 수주일 동안 환자가 어떻게 지냈는지 파악하는 일이 중요하지만, 현실적으로 쉽지 않다. 설계에 앞서 진행한 정신건강 전문가 6명(임상심리사 4명, 정신건강의학과 전문의 2명)과의 인터뷰에서 전문가들은 우울증 환자들이 무기력감과 인지적 부담 때문에 짧은 면담 시간 동안 침묵하거나 경험을 말로 꺼내기 어려워한다고 설명했다. 기존에 활용하던 종이 일기 역시 한계가 뚜렷했다. 한 전문가(E3)가 전한 사례다.</p>
<blockquote><em>“병동에서 종이 일기를 써 보게 한 적이 있는데, 적혀 있는 내용은 ‘오늘 그냥 기분이 안 좋았다’처럼 아주 단편적인 수준이었습니다. 그런데 나중에 면담을 해 보면 그날 다른 환자와 큰 다툼 같은 중요한 사건이 있었는데도 일기에는 전혀 적지 못한 경우가 많았어요.”</em></blockquote>
<p>백지 앞에 혼자 앉아 글을 구성하는 일 자체가 환자들에게는 큰 부담이었던 셈이다. 반대로 자연스러운 대화를 통해 조금씩 질문을 건네면 경험을 풀어내기 한결 수월해지지만, 임상 현장에서 검증되지 않은 자유 대화형 LLM을 그대로 쓰면 부적절하거나 위험한 응답이 나올 우려가 있다.</p>
<figure><img src="/images/notes/ai-self-reflection/fig-4.png" alt="그림 4. MindfulDiary의 환자용 대화형 일기 앱과 의료진 대시보드"><figcaption>그림 4. MindfulDiary의 전체 구성. (1) 환자용 모바일 앱은 대화를 통해 후속 질문을 건네고, 세 차례 이상 문답을 나누면 수정 가능한 일기 초안으로 정리해 준다. (2) 의료진 웹 대시보드는 PHQ-9 우울 점수의 추이, 주요 사건·감정 요약, 실제 대화 원문을 함께 보여 준다.</figcaption></figure>
<p>이를 해결하기 위해 우리는 정신건강 전문가들과 협업하여 <strong>MindfulDiary</strong>를 개발했다(그림 4). 환자가 오늘 있었던 일을 짧게 말하면 AI가 공감하며 후속 질문을 건네고, 세 차례 이상 대화가 오가면 흩어진 답변들을 한 편의 일기 초안으로 묶어 준다. 환자는 이 초안을 직접 수정하거나 대화를 더 이어 갈 수 있고, 담당 의사는 진료 전 대시보드에서 요약과 대화 원문을 함께 살펴볼 수 있다.</p>
<p>임상 환경에서 특히 신경 쓴 부분은 LLM이 자유롭게 대화하면서도 전문가들의 상담 원칙과 안전 기준을 벗어나지 않게 제어하는 일이었다. 하나의 긴 프롬프트에 모든 지침을 한꺼번에 넣으면 모델이 세부 규칙을 놓치기 쉽기 때문에, 대화를 <strong>라포 형성(Rapport) → 탐색(Exploration) → 마무리(Wrap-up)</strong>의 단계로 나누고 자해·자살 암시 등 위기 징후가 포착될 때 작동하는 민감 주제(Sensitive) 단계를 별도로 두었다(그림 5). 사용자가 메시지를 보낼 때마다 먼저 <strong>대화 분석기(Dialogue Analyzer)</strong>가 전체 대화 흐름과 턴 수를 바탕으로 현재 머물거나 이동할 단계를 판단하고 대화를 요약한다. 이어서 <strong>응답 생성기(Response Generator)</strong>가 해당 단계 전용 프롬프트와 대화 요약, 최근 세 턴의 대화를 입력받아 그 시점에 적절한 공감과 후속 질문을 생성하는 구조다.</p>
<figure><img src="/images/notes/ai-self-reflection/fig-5.png" alt="그림 5. MindfulDiary의 상태 기반 질문 생성 파이프라인"><figcaption>그림 5. MindfulDiary의 상태 기반(state-based) 대화 파이프라인. 매 발화마다 (1) 사용자 입력과 대화 이력이 들어오면, (2) 대화 분석기(Dialogue Analyzer)가 현재 단계와 턴 수를 고려해 다음 대화 단계(Rapport / Exploration / Wrap-up / Sensitive)와 대화 요약을 산출하고, (3) 응답 생성기(Response Generator)가 선택된 단계 전용 프롬프트와 요약·최근 대화를 바탕으로 후속 질문을 생성한다.</figcaption></figure>
<p>이 시스템을 바탕으로 대학병원 정신건강의학과 외래에서 주요우울장애(MDD) 진단을 받은 환자 28명(12~28세, 평균 17.6세)과 전문의 5명을 대상으로 4주간 현장 연구를 진행했다.</p>

### 3.2 후속 질문을 통해 환자 자신의 말로 구체화된 경험

<p>4주 동안 참여자들은 총 501편의 일기를 남기며 AI와 총 4,410건(환자와 AI 각각 2,205건)의 메시지를 주고받았다. AI가 생성한 메시지 2,205건을 분석해 보니, 그중 <strong>72%가 사용자의 일상 경험과 감정을 더 물어보는 ‘질문’ 형태</strong>였다(나머지는 공감이나 안부 응답 등). DiaryMate가 문장 후보를 내밀었다면, MindfulDiary에서 AI가 한 일의 대부분은 환자가 다음 말을 이어 갈 수 있도록 되묻는 일이었다.</p>
<p>이렇게 후속 질문이 이어지자, 혼자 썼다면 ‘스트레스받았다’ 한 줄로 끝났을 이야기가 환자 자신의 말을 통해 구체화되었다. 실제 참여자(P13)의 대화 일부를 보면 그 과정이 잘 드러난다.</p>
<ul><li><strong>P13</strong>: <em>“내가 왜 이렇게 행동하는지 너무 한심했고 이유를 알고 싶었어요.”</em></li><li><strong>AI</strong>: <em>“그런 감정을 겪느라 정말 힘들었겠어요. 이런 일이 자주 있나요?”</em> → <strong>P13</strong>: <em>“최근 들어 더 심해진 것 같아요.”</em></li><li><strong>AI</strong>: <em>“그렇군요. 왜 더 심해졌는지 짐작 가는 이유가 있나요?”</em> → <strong>P13</strong>: <em>“요즘 정신적으로 너무 지치고 스트레스를 많이 받았어요.”</em></li><li><strong>AI</strong>: <em>“많이 버거웠겠어요. 무엇 때문에 스트레스를 받는지 이야기해 줄 수 있나요?”</em> → <strong>P13</strong>: <em>“기숙사 문제랑, 친구 관계, 그리고 미래에 대한 걱정이요.”</em></li><li><strong>AI</strong>: <em>“여러 걱정이 겹쳐서 더 힘들겠네요. 지금 당장 가장 마음에 걸리는 문제는 무엇인가요?”</em> → <strong>P13</strong>: <em>“요즘은 친구 관계가 제일 신경 쓰여요.”</em></li><li><strong>AI</strong>: <em>“친구 관계 때문에 걱정이 크군요. 어떤 점이 가장 걱정되나요?”</em></li><li><strong>P13</strong>: <em>“사람들이 내 등 뒤에서 내 흉을 보고, 내 행동을 싫어하고, 모임에서 나를 빼놓고 있다는 생각이 들어서 너무 외로워요.”</em></li></ul>
<p>막연한 자책과 스트레스에서 출발한 대화가 여러 차례의 질문을 거치면서 기숙사·친구·진로라는 배경과, 그중에서도 ‘모임에서 배제된다고 느끼는 외로움’이라는 구체적인 생각과 감정으로 이어졌다. AI가 감정을 대신 넘겨짚어 써 준 것이 아니라, 환자가 스스로 원인을 짚고 자기 말로 설명하도록 도운 것이다.</p>
<p>이와 함께 임상 맥락에서 의미 있었던 두 가지 관찰이 더 있었다.</p>
<ul><li><strong>대화 조각을 일기로 엮어 주는 역할의 실용성</strong>: 질문에 답하다 보면 사건과 감정이 여러 차례의 짧은 답변에 흩어져 나온다. 예컨대 아버지에게 케이크와 음식을 만들어 드린 날을 이야기한 환자(P3)는 처음에 ‘아빠가 맛있다고 해 준 일’만 언급했다가, 후속 질문에 답하며 ‘만드는 동안 지치고 실망스러웠던 기분’과 ‘칭찬을 들었을 때의 뿌듯함’을 차례로 꺼냈다. 앱이 이 대화를 한 편의 일기 초안으로 정리해 주자, 문장을 어떻게 이을지 몰라 글쓰기를 부담스러워하던 환자들도 4주 내내 비교적 꾸준한 참여(인당 평균 17.9편)를 유지했다.</li><li><strong>기계이기에 가능했던 질문들</strong>: 참여 전문의(E4)는 사람이 직접 묻기 조심스러운 질문을 AI가 완충지대 없이 건넬 수 있다는 점을 짚었다. 예를 들어 어머니에 대해 매우 부정적으로 말하는 환자에게 의사가 <em>“어릴 때 어머니가 잘해 주신 적은 없었나요?”</em>라고 다른 관점을 물으면, 환자는 <em>“왜 선생님은 엄마 편을 드세요?”</em>라며 방어적으로 반응하기 쉽다. 반면 상대가 기계일 때는 그런 편들기 우려가 적어 환자들이 덜 방어적으로 다른 각도의 질문에 답할 수 있었다.</li></ul>

### 3.3 진료실 소통의 변화와 임상 적용의 과제

<p>환자들이 남긴 대화형 일기는 외래 진료 준비와 면담 과정에도 실질적인 변화를 가져왔다. 의사들은 진료 전 환자 한 명당 5~10분 정도 대시보드를 검토하며, PHQ-9 우울 점수의 추이를 먼저 확인한 뒤 점수 변화가 큰 날의 사건·감정 요약과 대화 원문을 읽어 보았다.</p>
<p>의사들은 기록을 통해 환자의 <strong>사건–인식–반응</strong>이 연결된 맥락을 파악할 수 있었고, 특히 진료실에서는 듣기 어려웠던 <strong>긍정적인 일상 경험</strong>을 볼 수 있었다는 점을 높이 평가했다. 한 전문의(E1)는 진료실에 오는 환자들은 대개 힘들었던 일만 이야기하는데, 일기에서 <em>‘이걸 했더니 기분이 좋았다’</em>는 기록들을 확인하며 회복에 중요한 긍정적 정서의 단서를 얻을 수 있었다고 말했다. 또한 한 환자(P9)는 진료실에 들어오자마자 의사에게 <em>“선생님, 제가 쓴 거 보셨어요?”</em>라고 먼저 물으며, 자신이 미리 기록해 둔 내용을 바탕으로 그날 진료에서 하고 싶은 이야기를 먼저 꺼내기도 했다.</p>
<p>동시에 전문의들과의 인터뷰에서는 이러한 시스템을 실제 임상에 도입할 때 주의해야 할 한계와 위험도 구체적으로 제기되었다.</p>
<ol><li><strong>진료 소통 채널이 될 때의 역설</strong>: 환자가 의사가 읽을 것을 의식하고 일기를 쓰는 만큼, 일부 환자군(예: 경계성 성격장애 등)에서는 자신의 상태를 솔직히 돌아보기보다 의료진이나 주변인의 관심을 끌기 위해 고통을 과장하는 수단으로 오용될 가능성이 우려되었다.</li><li><strong>왜곡된 사고의 강화 위험</strong>: 망상이나 심한 인지 왜곡이 있는 환자의 경우, 과거 기록을 다시 읽고 LLM이 정리해 준 요약을 확인하는 과정이 오히려 <em>“역시 내가 맞았어”</em>라며 기존의 왜곡된 믿음을 굳히는 되먹임 고리(feedback loop)가 될 수 있다는 지적(E2)이 있었다.</li><li><strong>질문과 요약에 담기는 방향성</strong>: 답 대신 질문을 건넨다고 해서 AI의 개입이 완전히 중립적인 것은 아니었다. 예컨대 공부에 어려움을 겪던 환자(P2)에게 AI가 게임 캐릭터를 키울 때 느끼는 성취감을 공부에도 적용해 볼 수 있겠느냐고 물어 학습 목표 설정으로 이어진 사례에서도, 두 경험을 연결하는 방향 자체는 AI의 질문이 제안한 것이었다. 의료진 대시보드의 요약 역시 LLM이 어떤 사건을 먼저 뽑아 올리느냐에 따라 의사의 진료 준비 초점이 달라질 수 있어, 환자가 실제로 쓴 표현(<em>in vivo</em> 문구)과 대화 원문을 함께 대조해 볼 수 있는 장치가 중요함을 확인했다.</li></ol>

---


## 4. 종합 논의 — 자기성찰 도구의 설계와 프레이밍


### 4.1 탐색에서 적용까지의 흐름이 보여 준 성찰의 조건

<p>DiaryMate에서 MindfulDiary로 이어진 두 연구는 자기성찰에 AI를 어떻게 위치시켜야 하는지에 대해 일관된 시사점을 준다.</p>
<p>탐색적으로 문장 제안을 시도한 DiaryMate에서는 낯선 문장 후보를 내 감정과 비교해 볼 때 관점이 넓어졌지만, AI의 매끄러운 문장을 그대로 수용할 때는 원래 감정이 덮이는 과의존이 일어났다. 이를 보완하기 위해 질문 중심으로 전환한 MindfulDiary에서는 환자가 자기 말로 경험을 구체화하고 진료 대화를 여는 실용적 가치를 확인했지만, AI가 어떤 질문을 던지고 어떻게 요약하느냐가 여전히 환자와 의사의 초점에 영향을 주었다.</p>
<p>결국 두 연구 모두에서 AI는 성찰의 출발점을 마련해 주었지만, 그것이 자기 이해로 이어지려면 <strong>사람이 AI의 제안이나 요약을 자신의 실제 기억에 비춰 검토하고, 빠진 맥락을 자기 말로 보태며, 필요할 때 방향을 고쳐 잡을 수 있는 구조</strong>가 뒷받침되어야 했다.</p>

### 4.2 사적 경험의 프레이밍과 멀티모달 기록으로의 확장

<p>커뮤니케이션학에서 로버트 엔트먼(Robert Entman)은 프레이밍을 특정 측면을 선택해 텍스트 안에서 더 두드러지게 만듦으로써 문제의 정의와 해석에 영향을 주는 일로 설명했다 (Entman, 1993). 매스미디어가 사회적 의제를 프레이밍한다면, 개인화된 AI 도구는 한 사람이 자신의 하루를 돌아보는 <strong>사적인 경험</strong>을 프레이밍한다. 일기장에 먼저 뜨는 문장 후보 다섯 줄, AI가 골라 묻는 후속 질문, 진료 전 화면 첫 줄에 놓이는 요약문은 모두 지난 일상 중 무엇에 주목하게 할지를 선택하는 설계이기 때문이다.</p>
<p>에릭 바우머는 익숙한 해석에 의문이 생기는 순간(breakdown), 그 의문을 더 살펴보는 탐구(inquiry), 그리고 경험을 이해하는 방식의 변화(transformation)를 성찰의 세 차원으로 제시했다 (Baumer, 2015). AI가 골라 보여 준 기록이나 후속 질문은 이런 성찰의 계기가 될 수 있다. 사용자가 원래 기록을 확인하고, 빠진 사정을 덧붙이고, 질문의 방향도 바꿀 수 있다면 AI가 짚은 단서를 자기 경험에 비춰 살펴볼 수 있다. 아래 표는 이를 위해 기록 도구가 무엇을, 언제, 어떻게 보여 줄지와 그 선택을 사용자가 어떻게 조정할 수 있을지를 정리한 것이다.</p>
<table><thead><tr><th>설계 결정</th><th>도구가 제공할 수 있는 단서</th><th>사용자가 할 수 있어야 하는 일</th></tr></thead><tbody><tr><td><strong>무엇을 볼까</strong></td><td>일기 문장 후보, 사건·감정 요약, AI가 찾은 주요 장면</td><td>요약 앞뒤의 대화 원문을 열어 보고, 자신이 중요하게 여기는 기록을 직접 더한다.</td></tr><tr><td><strong>언제 볼까</strong></td><td>사건 직후의 짧은 기록과 시간이 지난 뒤 다시 볼 기회</td><td>감정이 올라온 직후에 적을지, 여유가 있을 때 거리를 두고 돌아볼지 스스로 정한다.</td></tr><tr><td><strong>어떻게 볼까</strong></td><td>다양한 관점의 문장 후보, 후속 질문, 다른 날과의 비교</td><td>질문의 방향을 바꾸거나, AI 해석에 빠진 사정을 자기 말로 덧붙이고 경계를 표시한다.</td></tr></tbody></table>
<p>이러한 설계 질문은 텍스트 일기를 넘어 일상 기록의 형태가 다양해질수록 더욱 중요해진다. 최근 가족 돌봄자의 성찰 글쓰기 연구는 돌봄 현장과의 시간적·공간적·사회적 거리에 따라 성찰 방식이 달라짐을 보여 주었고 (Norihama et al., 2026), Introspectus AI 연구에서는 실험군 참여자들이 직접 고른 일상 장면을 1인칭 시점으로 촬영해 올리고 그 기록을 바탕으로 AI와 대화를 나누었다 (Li et al., 2025).</p>
<p>현재 TwelveLabs에서 근무하며 몸담고 있는 영상 AI 분야의 맥락에서도 이 변화는 가깝게 체감된다. 스마트 안경이나 웨어러블 기기로 일상의 짧은 영상과 생체 신호가 쌓이게 되면, 앞으로는 영상 AI가 여러 날의 말과 행동 속에서 되돌아볼 만한 장면을 찾아 주는 일이 가능해진다. 텍스트 일기에서는 내가 기억하는 일만 적었지만, 촬영된 장면을 다시 보면 미처 의식하지 못했던 내 표정이나 대화 습관을 기억과 대조해 볼 수 있다. 다만 하루 중 어느 장면을 먼저 띄우고 어디서부터 재생을 시작하느냐가 곧 강력한 프레임이 되는 만큼, AI가 고른 구간과 내가 중요하게 여긴 순간을 비교하고 내 설명을 덧붙이는 상호작용 설계는 한층 더 중요한 과제가 된다.</p>

---


## 5. 결론 — 나를 더 잘 아는 AI 시대, 인간과 정렬된 성찰을 위하여

<p>먼저 이 발제에서 소개한 두 연구의 한계를 짚어 두고자 한다. 두 연구는 통제군을 둔 효과 검증 실험이 아니라, 실제 생활과 진료 현장에서 사람들이 AI와 함께 경험을 표현하고 다시 읽는 과정을 관찰한 현장 연구다. 예를 들어 DiaryMate의 10일 사용 전후로 참여자가 보고한 스트레스 점수는 낮아졌으나 전반적인 정신적 안녕 점수의 변화는 통계적으로 뚜렷하지 않았고, 이러한 변화에 AI 기능이 미친 순수한 효과를 확인하려면 별도의 비교 연구가 필요하다. 앞으로는 AI의 도움으로 무엇을 새롭게 알아차렸는지, 그 이해가 실제 일상이나 진료의 다음 선택에 쓰였는지, 나아가 장기적인 안녕으로 이어졌는지를 구분해 살펴보아야 한다.</p>
<p>그럼에도 이 두 연구를 통해 꼭 나누고 싶은 질문은 앞으로 다가올 기술 환경에 관한 것이다. 지금까지 본 텍스트 일기 연구만 해도 사람들은 몇 줄의 추천 문장에 원래 감정을 잊거나 AI의 질문 방향에 영향을 받았다. 그런데 앞으로 수년 치의 대화 기록과 일상 데이터, 나아가 1인칭 영상까지 결합된다면 어떨까? 기억을 정확히 끄집어내고 반복되는 행동·감정 패턴을 찾아내는 일, 즉 성찰을 구성하는 상당 부분의 인지적 분석에서 <strong>나 자신보다 나를 더 잘 파악하는 AI</strong>를 마주하게 될 가능성이 크다.</p>
<p>‘나를 나보다 더 잘 아는 것처럼 보이는 AI’ 앞에서는 새로운 현상들이 나타날 수 있다. 내 감정의 이유를 스스로 고민하기보다 데이터로 무장한 AI의 해석을 곧바로 ‘진짜 내 모습’으로 받아들이는 <strong>자기 이해의 외주화</strong>가 훨씬 강해질 수 있고, 과거 데이터에서 추출된 패턴이 아무리 정확하더라도 그것에 의존하다 보면 과거의 성향 안에 미래의 선택까지 가두어 버릴 위험도 있다.</p>
<p>그렇다면 성찰의 많은 영역에서 AI가 뛰어난 지능을 발휘할 때, 인간에게 남는 고유한 역할은 무엇일까? 알렉산더 왕(Alexandr Wang)은 AI로 지능과 실행 역량이 널리 보급될수록 어떤 미래를 만들고 싶은지에 대한 비전과 의지가 더 중요해질 것이라고 전망했다 (Y Combinator, 2026). AI가 내 지난 기록에서 내가 놓친 반복 패턴을 정확히 찾아 줄 수는 있어도, <strong>그 반복 가운데 무엇을 내 삶의 소중한 부분으로 지키고 무엇을 다음 주부터 바꾸어 나갈지</strong>는 데이터만으로 결정되지 않는다. 그 패턴이 내 삶에서 어떤 의미인지 납득하고 앞으로 어떤 사람이 되고 싶은지 방향을 정하는 일은 여전히 당사자의 몫이다.</p>
<p>이 관점에서 볼 때, <strong>인간과 정렬된(human-aligned) 성찰 도구</strong>란 사용자를 가장 그럴듯하게 규정해 주는 AI가 아니라, 뛰어난 분석력을 갖추되 최종적인 의미 부여와 방향 설정의 주도권을 인간에게 남겨 두는 시스템이어야 한다. 구체적으로는 ① AI가 짚은 단서의 <strong>원래 근거(원문과 장면)를 확인</strong>할 수 있고, ② AI의 분석에 빠진 사정과 <strong>내가 원하는 방향(목표)을 내 말로 덧붙일 수 있으며</strong>, ③ 생각이 바뀌면 <strong>앞선 해석과 판단을 언제든 다시 검토해 고쳐 쓸 수 있는</strong> 구조다.</p>
<p>성찰을 ‘경험을 다음 판단의 힘으로 바꾸는 과정’이라고 할 때, AI가 찾아 준 정교한 단서들을 발판 삼아 나에게 중요한 가치를 스스로 정리하고 다음 선택을 내릴 수 있다면, 그때 비로소 AI는 나를 대신 정의하는 기계가 아니라 나와 정렬된 성찰 파트너가 될 수 있을 것이다.</p>

---


### 앞으로 함께 탐구하고 싶은 질문

<ol><li><strong>나보다 나를 더 잘 분석하는 AI 앞에서의 자기 이해</strong><br>대화 기록, 생체 신호, 일상 영상이 쌓여 AI가 나보다 내 감정 변화와 행동 패턴을 더 정확히 짚어내게 될 때, 사람에게는 어떤 심리적·행동적 현상(예: 자기 해석의 외주화, 과거 패턴에 대한 순응 등)이 나타날까?</li><li><strong>인간과 정렬되는(Human-Aligned) 성찰과 인간의 역할</strong><br>성찰의 분석적 과정을 AI가 상당 부분 수행할 수 있는 시대에 인간에게 끝까지 남아야 할 고유한 성찰의 역할은 무엇이며, AI의 분석이 인간의 주체적 가치 판단·방향 설정과 정렬되도록 만들려면 어떤 상호작용 원칙이 필요할까?</li></ol>

---


## 참고문헌

<ul><li>Baumer, E. P. S. (2015). Reflective informatics: Conceptual dimensions for designing technologies of reflection. <em>Proceedings of the 33rd Annual ACM Conference on Human Factors in Computing Systems (CHI ’15)</em>, 585–594. <a href="https://doi.org/10.1145/2702123.2702234" target="_blank" rel="noopener">https://doi.org/10.1145/2702123.2702234</a></li><li>Dewey, J. (1916). <em>Democracy and education: An introduction to the philosophy of education</em>. The Macmillan Company. <a href="https://archive.org/details/democracyeducati00deweiala" target="_blank" rel="noopener">https://archive.org/details/democracyeducati00deweiala</a></li><li>Entman, R. M. (1993). Framing: Toward clarification of a fractured paradigm. <em>Journal of Communication</em>, 43(4), 51–58. <a href="https://doi.org/10.1111/j.1460-2466.1993.tb01304.x" target="_blank" rel="noopener">https://doi.org/10.1111/j.1460-2466.1993.tb01304.x</a></li><li>Gero, K. I., Liu, V., &amp; Chilton, L. B. (2022). Sparks: Inspiration for science writing using language models. <em>Proceedings of the 2022 ACM Designing Interactive Systems Conference (DIS ’22)</em>, 1002–1019. <a href="https://doi.org/10.1145/3532106.3533533" target="_blank" rel="noopener">https://doi.org/10.1145/3532106.3533533</a></li><li>Hollis, V., Pekurovsky, A., Wu, E., &amp; Whittaker, S. (2018). On being told how we feel: How algorithmic sensor feedback influences emotion perception. <em>Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies</em>, 2(3), Article 114. <a href="https://doi.org/10.1145/3264924" target="_blank" rel="noopener">https://doi.org/10.1145/3264924</a></li><li>Jakesch, M., Bhat, A., Buschek, D., Zalmanson, L., &amp; Naaman, M. (2023). Co-writing with opinionated language models affects users’ views. <em>Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems (CHI ’23)</em>, Article 111. <a href="https://doi.org/10.1145/3544548.3581196" target="_blank" rel="noopener">https://doi.org/10.1145/3544548.3581196</a></li><li>Kim, T. (2024). <em>Designing for mental wellbeing: Exploring the role of artificial intelligence for reflective practice</em> [Doctoral dissertation, Korea Advanced Institute of Science and Technology]. KAIST Library. <a href="https://library.kaist.ac.kr/search/detail/view.do?bibCtrlNo=1099244&amp;flag=dissertation" target="_blank" rel="noopener">https://library.kaist.ac.kr/search/detail/view.do?bibCtrlNo=1099244&amp;flag=dissertation</a></li><li>Kim, T., Bae, S., Kim, H. A., Lee, S.-W., Hong, H., Yang, C., &amp; Kim, Y.-H. (2024). MindfulDiary: Harnessing large language model to support psychiatric patients’ journaling. <em>Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems (CHI ’24)</em>, Article 701. <a href="https://doi.org/10.1145/3613904.3642937" target="_blank" rel="noopener">https://doi.org/10.1145/3613904.3642937</a></li><li>Kim, T., Shin, D., Kim, Y.-H., &amp; Hong, H. (2024). DiaryMate: Understanding user perceptions and experience in human-AI collaboration for personal journaling. <em>Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems (CHI ’24)</em>, Article 1046. <a href="https://doi.org/10.1145/3613904.3642693" target="_blank" rel="noopener">https://doi.org/10.1145/3613904.3642693</a></li><li>Lee, M., Liang, P., &amp; Yang, Q. (2022). CoAuthor: Designing a human-AI collaborative writing dataset for exploring language model capabilities. <em>Proceedings of the 2022 CHI Conference on Human Factors in Computing Systems (CHI ’22)</em>, Article 388. <a href="https://doi.org/10.1145/3491102.3502030" target="_blank" rel="noopener">https://doi.org/10.1145/3491102.3502030</a></li><li>Lehmann, F., Markert, N., Dang, H., &amp; Buschek, D. (2022). Suggestion lists vs. continuous generation: Interaction design for writing with generative models on mobile devices affect text length, wording and perceived authorship. <em>Proceedings of Mensch und Computer 2022</em>, 192–208. <a href="https://doi.org/10.1145/3543758.3543947" target="_blank" rel="noopener">https://doi.org/10.1145/3543758.3543947</a></li><li>Li, S., Zhu, G., Peng, D., Shen, X., Tu, C., Meng, X., Pai, Y. S., Barbareschi, G., &amp; Minamizawa, K. (2025). Introspectus AI: Long-term AI-driven dialogue training to promote self-reflection. <em>Proceedings of the ACM on Human-Computer Interaction</em>, 9(7), Article CSCW435. <a href="https://doi.org/10.1145/3757616" target="_blank" rel="noopener">https://doi.org/10.1145/3757616</a></li><li>McBain, R. K., Bozick, R., Diliberti, M., Zhang, L. A., Zhang, F., Burnett, A., Kofner, A., Rader, B., Breslau, J., Stein, B. D., Mehrotra, A., Uscher-Pines, L., Cantor, J., &amp; Yu, H. (2025). Use of generative AI for mental health advice among US adolescents and young adults. <em>JAMA Network Open</em>, 8(11), Article e2542281. <a href="https://doi.org/10.1001/jamanetworkopen.2025.42281" target="_blank" rel="noopener">https://doi.org/10.1001/jamanetworkopen.2025.42281</a></li><li>Norihama, S., Iwane, Y., Takezawa, J., Hosio, S., Hirano, M., Yamashita, N., &amp; Yatani, K. (2026). Two modes of reflection: How temporal, spatial, and social distances affect reflective writing in family caregiving. <em>Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies</em>, 10(3), Article 143. <a href="https://doi.org/10.1145/3831973" target="_blank" rel="noopener">https://doi.org/10.1145/3831973</a></li><li>Noy, S., &amp; Zhang, W. (2023). Experimental evidence on the productivity effects of generative artificial intelligence. <em>Science</em>, 381(6654), 187–192. <a href="https://doi.org/10.1126/science.adh2586" target="_blank" rel="noopener">https://doi.org/10.1126/science.adh2586</a></li><li>Ryff, C. D. (1989). Happiness is everything, or is it? Explorations on the meaning of psychological well-being. <em>Journal of Personality and Social Psychology</em>, 57(6), 1069–1081. <a href="https://doi.org/10.1037/0022-3514.57.6.1069" target="_blank" rel="noopener">https://doi.org/10.1037/0022-3514.57.6.1069</a></li><li>Wu, S., Liu, Y., Ruan, M., Chen, S., &amp; Xie, X.-Y. (2025). Human-generative AI collaboration enhances task performance but undermines human’s intrinsic motivation. <em>Scientific Reports</em>, 15, Article 15105. <a href="https://doi.org/10.1038/s41598-025-98385-2" target="_blank" rel="noopener">https://doi.org/10.1038/s41598-025-98385-2</a></li><li>Y Combinator. (2026, July 29). <em>Alexandr Wang: “This is a once-in-a-civilization opportunity”</em> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=sJ4VJWycX9M" target="_blank" rel="noopener">https://www.youtube.com/watch?v=sJ4VJWycX9M</a></li></ul>
