import { Header } from "../components/landing/header";
import { Hero } from "../components/landing/hero";
import { LiveMeeting } from "../components/landing/live-meeting";
import { RecordsAnswers } from "../components/landing/records-answers";
import { Cheat } from "../components/landing/cheat";
import { FeedsAnswers } from "../components/landing/feeds-answers";
import { WentWrong } from "../components/landing/went-wrong";
import { FAQ } from "../components/landing/faq";
import { Footer } from "../components/landing/footer";

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-[#eef1f7] via-white to-white">
      <Header />
      <Hero />
      <LiveMeeting />
      <RecordsAnswers />
      <Cheat />
      <FeedsAnswers />
      <div className="bg-gradient-to-b from-white to-[#f2f4fa]">
        <WentWrong />
        <FAQ />
      </div>
      <div className="bg-gradient-to-b from-[#eef1f7] to-[#e4e9f5]">
        <Footer />
      </div>
    </div>
  );
}

export default Index;
