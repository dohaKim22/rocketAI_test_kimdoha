import ChatBubble from "../components/ChatBubble";
import SajuChart from "../components/SajuChart";

export default function Home() {
  

  return (
<div className="relative max-w-[448px] mx-auto p-4">
  {/* 이미지 */}
  <img 
    src="/backgroundImg.png" 
    alt="배경사진"
    className="w-full h-auto block"
  />

  {/* 말풍선 */}
  <div className="absolute top-[32.6%] left-3/7 -translate-x-1/2 w-[70%] max-w-[252px] break-words">
  <ChatBubble 
    text="안녕하세요! 프론트로 지원하게 된 김도하 입니다." 
    type="received"
  />
</div>
  <div className="absolute top-[49.4%] left-3/9 -translate-x-1/2 w-4/6 max-w-[252px] break-words">
    <ChatBubble 
      text="정말 간절한 개발자가 되겠습니다. 항상 노력하고 최선을 다하는 모습만 보이겠습니다!" 
      type="sent" 
    />
  </div>

  {/* 사주팔자 표 */}
  <div className="absolute top-[66.5%] left-1/2 -translate-x-1/2 w-full max-w-[420px]">
    <SajuChart />
  </div>
</div>
  );
}
