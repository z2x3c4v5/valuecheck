import { useState } from 'react';

// 4학년 수준에 맞게 단어 뜻과 예시를 재구성한 데이터입니다.
const moralValues = [
  {
    id: 1, name: '감사', emoji: '🙏',
    definition: '당연하게 생각하지 않고 고마워하는 마음이에요.',
    example: '친구가 지우개를 빌려주었을 때 "정말 고마워!"라고 웃으며 말해요.',
    benefit: '서로 고마워하면 우리 반에 따뜻한 말이 오가고 친구 사이가 더 가까워져요.',
    color: 'bg-red-100 hover:bg-red-200 text-red-800 border-red-300'
  },
  {
    id: 2, name: '관용', emoji: '🤝',
    definition: '나와 생각이 달라도 이해해주고, 작은 실수는 넘어가 주는 마음이에요.',
    example: '친구가 실수로 내 발을 밟았을 때 화내지 않고 "괜찮아"라고 말해줘요.',
    benefit: '작은 실수를 넘어가 주면 다툼이 줄어들고 누구나 마음 편하게 지낼 수 있어요.',
    color: 'bg-orange-100 hover:bg-orange-200 text-orange-800 border-orange-300'
  },
  {
    id: 3, name: '규칙 준수', emoji: '🚥',
    definition: '모두가 안전하고 즐겁기 위해 정한 약속을 잘 따르는 거예요.',
    example: '다치지 않게 복도에서는 뛰지 않고 사뿐사뿐 걸어 다녀요.',
    benefit: '모두가 약속을 지키면 우리 반이 안전하고 질서 있게 돌아가요.',
    color: 'bg-amber-100 hover:bg-amber-200 text-amber-800 border-amber-300'
  },
  {
    id: 4, name: '근면', emoji: '💦',
    definition: '게으름 피우지 않고 부지런히 꾸준하게 노력하는 거예요.',
    example: '매일매일 정해진 시간에 스스로 책상에 앉아 숙제를 끝내요.',
    benefit: '각자 맡은 일을 부지런히 하면 우리 반 일이 척척 잘 풀려요.',
    color: 'bg-yellow-100 hover:bg-yellow-200 text-yellow-800 border-yellow-300'
  },
  {
    id: 5, name: '너그러움', emoji: '🎁',
    definition: '내 것을 아까워하지 않고 다른 사람에게 잘 나누어 주는 마음이에요.',
    example: '맛있는 간식이 생겼을 때, 나 혼자 먹지 않고 짝꿍과 나누어 먹어요.',
    benefit: '서로 나누면 우리 반에 부족한 친구 없이 다 같이 즐거워져요.',
    color: 'bg-lime-100 hover:bg-lime-200 text-lime-800 border-lime-300'
  },
  {
    id: 6, name: '배려', emoji: '🥰',
    definition: '다른 사람의 마음이나 형편을 먼저 생각해주고 도와주는 거예요.',
    example: '무거운 짐을 들고 가시는 선생님을 보면 "제가 들어드릴게요!"하고 도와드려요.',
    benefit: '서로 먼저 생각해 주면 우리 반에 외롭거나 소외되는 친구가 없어져요.',
    color: 'bg-green-100 hover:bg-green-200 text-green-800 border-green-300'
  },
  {
    id: 7, name: '봉사', emoji: '🧹',
    definition: '칭찬이나 대가를 바라지 않고 남을 위해 힘써 돕는 일이에요.',
    example: '아무도 시키지 않았지만, 쉬는 시간에 교실 바닥에 떨어진 쓰레기를 주워요.',
    benefit: '작은 일도 먼저 나서서 도우면 우리 반이 깨끗하고 지내기 좋아져요.',
    color: 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border-emerald-300'
  },
  {
    id: 8, name: '사랑', emoji: '❤️',
    definition: '누군가를 아주 많이 아끼고 소중하게 생각하는 따뜻한 마음이에요.',
    example: '부모님께 "사랑해요"라고 말하며 꼭 안아드려요.',
    benefit: '서로 아끼고 사랑하면 우리 반이 한 가족처럼 든든해져요.',
    color: 'bg-teal-100 hover:bg-teal-200 text-teal-800 border-teal-300'
  },
  {
    id: 9, name: '생명 존중', emoji: '🌱',
    definition: '작은 벌레나 식물이라도 살아있는 모든 것을 아프지 않게 소중히 여기는 마음이에요.',
    example: '길가에 핀 작은 꽃이 예쁘다고 꺾지 않고 눈으로만 바라봐요.',
    benefit: '작은 생명도 소중히 여기면 우리 반이 따뜻하고 평화로워져요.',
    color: 'bg-cyan-100 hover:bg-cyan-200 text-cyan-800 border-cyan-300'
  },
  {
    id: 10, name: '성실', emoji: '⭐',
    definition: '내가 맡은 일을 대충 하지 않고 끝까지 최선을 다하는 거예요.',
    example: '내가 청소 당번일 때, 보이지 않는 구석까지 깨끗하게 청소해요.',
    benefit: '각자 최선을 다하면 우리 반 친구들이 서로를 믿고 의지할 수 있어요.',
    color: 'bg-sky-100 hover:bg-sky-200 text-sky-800 border-sky-300'
  },
  {
    id: 11, name: '신뢰', emoji: '🤝',
    definition: '거짓말을 하지 않을 거라 굳게 믿고 의지하는 마음이에요.',
    example: '"절대 다른 사람한테 말 안 할게!"라고 약속한 친구의 말을 의심하지 않고 믿어요.',
    benefit: '서로 믿어 주면 우리 반에서 마음을 편하게 나눌 수 있어요.',
    color: 'bg-blue-100 hover:bg-blue-200 text-blue-800 border-blue-300'
  },
  {
    id: 12, name: '아름다움', emoji: '✨',
    definition: '보기 좋고 고운 말과 행동으로 다른 사람의 마음을 기쁘게 하는 거예요.',
    example: '친구가 그린 그림을 보고 "와, 색칠을 정말 예쁘게 했네!"라고 칭찬해 줘요.',
    benefit: '고운 말을 주고받으면 우리 반 분위기가 환하고 기분 좋아져요.',
    color: 'bg-indigo-100 hover:bg-indigo-200 text-indigo-800 border-indigo-300'
  },
  {
    id: 13, name: '예의', emoji: '🙇',
    definition: '어른을 공경하고 다른 사람을 존중하여 바르게 행동하는 모습이에요.',
    example: '학교에서 선생님이나 이웃 어른을 마주치면 걸음을 멈추고 "안녕하세요!"라고 배꼽 인사해요.',
    benefit: '서로 존중하며 예의를 지키면 우리 반에 기분 상하는 일이 줄어들어요.',
    color: 'bg-violet-100 hover:bg-violet-200 text-violet-800 border-violet-300'
  },
  {
    id: 14, name: '용기', emoji: '🦁',
    definition: '무섭고 떨리더라도 옳은 일을 위해 씩씩하게 나서는 거예요.',
    example: '친구가 나쁜 장난으로 다른 친구를 괴롭힐 때 "그러지 마!"라고 당당하게 말해요.',
    benefit: '옳은 말을 할 수 있는 친구가 많으면 우리 반에서 괴롭힘이 사라져요.',
    color: 'bg-purple-100 hover:bg-purple-200 text-purple-800 border-purple-300'
  },
  {
    id: 15, name: '용서', emoji: '🕊️',
    definition: '나에게 잘못한 사람을 미워하지 않고 화를 풀어주는 거예요.',
    example: '동생이 내 장난감을 망가뜨리고 사과했을 때 "다음부턴 조심해"라고 말하며 다시 같이 놀아줘요.',
    benefit: '서로 용서하면 다툰 뒤에도 금방 다시 친해질 수 있어요.',
    color: 'bg-fuchsia-100 hover:bg-fuchsia-200 text-fuchsia-800 border-fuchsia-300'
  },
  {
    id: 16, name: '자율', emoji: '🧭',
    definition: '누가 시키거나 잔소리하지 않아도 내가 해야 할 일을 스스로 알아서 하는 거예요.',
    example: '아침에 부모님이 깨우시기 전에 알람 소리를 듣고 스스로 일어나요.',
    benefit: '각자 스스로 알아서 하면 선생님이 없어도 우리 반이 잘 돌아가요.',
    color: 'bg-pink-100 hover:bg-pink-200 text-pink-800 border-pink-300'
  },
  {
    id: 17, name: '정의', emoji: '⚖️',
    definition: '억울한 사람이 생기지 않도록 차별 없이 모두에게 공평하게 대하는 거예요.',
    example: '친구들과 맛있는 간식을 나눌 때, 힘이 센 친구라고 더 주지 않고 똑같은 크기로 나누어요.',
    benefit: '모두에게 공평하게 대하면 우리 반에 억울한 친구가 생기지 않아요.',
    color: 'bg-rose-100 hover:bg-rose-200 text-rose-800 border-rose-300'
  },
  {
    id: 18, name: '정직', emoji: '🗣️',
    definition: '잘못을 숨기려 거짓말을 하지 않고 있는 그대로 솔직하게 말하는 거예요.',
    example: '집에서 실수로 컵을 깼을 때 숨기지 않고 "제가 실수로 깼어요, 죄송합니다"라고 솔직하게 말해요.',
    benefit: '솔직하게 말하면 우리 반에서 오해와 거짓말이 사라져요.',
    color: 'bg-red-50 hover:bg-red-100 text-red-700 border-red-200'
  },
  {
    id: 19, name: '책임감', emoji: '💪',
    definition: '내가 하기로 한 일이나 맡은 일을 핑계 대지 않고 끝까지 해내는 거예요.',
    example: '내가 키우기로 한 강아지에게 매일 잊지 않고 밥과 물을 줘요.',
    benefit: '각자 맡은 일을 끝까지 해내면 우리 반 모둠 활동이 잘 되어요.',
    color: 'bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200'
  },
  {
    id: 20, name: '친절', emoji: '😊',
    definition: '다른 사람에게 따뜻한 마음으로 부드럽고 상냥하게 대하는 거예요.',
    example: '길을 잘 몰라서 두리번거리는 1학년 동생에게 다가가 길을 안내해 줘요.',
    benefit: '서로 상냥하게 대하면 우리 반에 처음 온 친구도 금방 적응해요.',
    color: 'bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200'
  },
  {
    id: 21, name: '헌신', emoji: '🕯️',
    definition: '나보다 내가 사랑하는 사람이나 중요한 일을 위해 내 힘을 아낌없이 쓰는 거예요.',
    example: '내가 아플 때 밤새 잠을 주무시지 않고 내 곁을 지키며 간호해주시는 부모님의 마음이에요.',
    benefit: '서로를 위해 힘쓰면 우리 반이 어려울 때 똘똘 뭉칠 수 있어요.',
    color: 'bg-yellow-50 hover:bg-yellow-100 text-yellow-700 border-yellow-200'
  },
  {
    id: 22, name: '협동', emoji: '🤝',
    definition: '혼자 하기 힘든 일을 여러 사람이 마음과 힘을 하나로 모아서 함께 해내는 거예요.',
    example: '체육대회 때 반 친구들과 "하나, 둘!" 구호를 맞추며 함께 줄다리기를 해요.',
    benefit: '힘을 하나로 모으면 혼자서는 못 하는 큰일도 우리 반이 해낼 수 있어요.',
    color: 'bg-lime-50 hover:bg-lime-100 text-lime-700 border-lime-200'
  }
];

export default function App() {
  const [selectedItem, setSelectedItem] = useState(moralValues[0]);

  return (
    <div className="min-h-screen bg-blue-50 py-8 px-4 font-sans text-gray-800 selection:bg-blue-200">
      <div className="max-w-4xl mx-auto">

        {/* 헤더 영역 */}
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-3 flex items-center justify-center gap-2">
            <span className="text-4xl">🌟</span>
            우리가 소중하게 여기는 가치
            <span className="text-4xl">🌟</span>
          </h1>
          <p className="text-lg text-blue-700 font-medium">
            궁금한 단어를 클릭해서 뜻과 예시를 알아보아요!
          </p>
        </header>

        {/* 선택된 가치를 보여주는 메인 카드 (플래시카드 스타일) */}
        <div className={`
          relative w-full rounded-3xl p-6 md:p-10 mb-10 shadow-lg border-2 transition-all duration-500 ease-in-out
          ${selectedItem ? selectedItem.color : 'bg-white border-gray-200'}
        `}>
          {selectedItem ? (
            <div className="flex flex-col md:flex-row gap-8 items-center animate-fade-in">
              <div className="flex-shrink-0 flex flex-col items-center justify-center bg-white/60 rounded-full w-32 h-32 md:w-40 md:h-40 shadow-inner">
                <span className="text-5xl md:text-7xl mb-2">{selectedItem.emoji}</span>
                <span className="text-xl md:text-2xl font-bold text-gray-800">{selectedItem.name}</span>
              </div>

              <div className="flex-grow flex flex-col gap-4">
                <div className="bg-white/80 rounded-2xl p-4 md:p-5 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-blue-100 text-blue-800 text-sm font-bold px-3 py-1 rounded-full">무슨 뜻일까요? 🤔</span>
                  </div>
                  <p className="text-lg md:text-xl font-semibold leading-relaxed">
                    {selectedItem.definition}
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-4 md:p-5 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-green-100 text-green-800 text-sm font-bold px-3 py-1 rounded-full">생활 속 예시 💡</span>
                  </div>
                  <p className="text-lg md:text-xl font-medium text-gray-700 leading-relaxed">
                    {selectedItem.example}
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-4 md:p-5 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-purple-100 text-purple-800 text-sm font-bold px-3 py-1 rounded-full">우리 반이 좋아져요 🌈</span>
                  </div>
                  <p className="text-lg md:text-xl font-medium text-gray-700 leading-relaxed">
                    {selectedItem.benefit}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-48 text-gray-400">
              <span className="text-5xl mb-4">👆</span>
              <p className="text-xl font-semibold">아래에서 단어를 선택해 보세요!</p>
            </div>
          )}
        </div>

        {/* 가치 버튼 그리드 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {moralValues.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`
                group flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-200 transform hover:-translate-y-1 hover:shadow-md
                ${selectedItem?.id === item.id
                  ? `${item.color} ring-4 ring-blue-300 ring-opacity-50 scale-105`
                  : 'bg-white border-gray-200 text-gray-600 hover:border-blue-300'}
              `}
            >
              <span className={`text-3xl mb-2 transition-transform duration-200 ${selectedItem?.id === item.id ? 'scale-125' : 'group-hover:scale-110'}`}>
                {item.emoji}
              </span>
              <span className={`font-bold text-lg ${selectedItem?.id === item.id ? 'text-current' : 'text-gray-700'}`}>
                {item.name}
              </span>
            </button>
          ))}
        </div>

        {/* 하단 팁 */}
        <div className="mt-12 text-center text-blue-600 font-medium bg-blue-100 rounded-full py-3 px-6 max-w-fit mx-auto">
          선생님과 함께 우리 반이 가장 중요하게 생각하는 가치를 골라보세요! 🙋‍♀️🙋‍♂️
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}} />
    </div>
  );
}
