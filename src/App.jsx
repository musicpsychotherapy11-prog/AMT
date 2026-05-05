import React from "react";
import { motion } from "framer-motion";
import { Music, HeartPulse, MessageSquare, MapPin, Phone, Mail, GraduationCap } from "lucide-react";

const images = {
  instruments: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
  therapist: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0",
  workshop: "https://images.unsplash.com/photo-1507838153414-b4b713384a76",
};

const resources = [
  ["Analytical Music Therapy and “The Detour through Phantasy”", "분석적음악치료와 ‘환상을 통한 우회’", "Mary Priestley, 1980"],
  ["Music and the Shadow", "음악과 그림자", "Mary Priestley, 1987"],
  ["“Better trying than crying”: Analytical Music Therapy in a Medical Setting", "‘우는 것보다는 해보는 게 나아’: 의료 환경에서의 분석적 음악치료", "Benedikte B. Scheiby, 1999"],
  ["Analytical Music Therapy with Adults in Mental Health and in Counselling Work", "성인 정신건강 및 상담 현장에서의 분석적음악치료", "Inge Nygaard Pederson, 2002"],
  ["The Sound of Silence", "비언어적 내담자와 함께하는 분석적음악치료 기법의 활용", "Juliane Kowski, 2002"],
  ["The Psychodynamic Function of Music in Analytical Music Therapy with Children", "아동을 위한 분석적음악치료에서 음악의 정신역동적 기능", "Wolfgang Mahns, 2002"],
  ["The Role of Music in Analytical Music Therapy", "이야기를 전달하는 매개로서의 음악", "Colleen Purdon, 2002"],
  ["Improvisation as a Musical Healing Tool and Life Approach", "음악 즉흥연주를 통한 치유와 삶의 접근법", "Benedikte B. Scheiby, 2002"],
  ["Dying Alive", "만성 진행성 신경질환 성인 내담자를 위한 초월적 분석적음악치료 접근", "Benedikte B. Scheiby, 2005"],
  ["Analytical Music Therapy and Integrative Medicine", "의료적 트라우마가 정신에 미치는 영향", "Benedikte B. Scheiby, 2010"],
];

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-950 md:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-8 text-slate-600">{text}</p>}
    </div>
  );
}

function Nav() {
  const menus = [
    ["AMT", "#amt"],
    ["임상", "#clinical"],
    ["연구", "#research"],
    ["게시판", "#board"],
  ];
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/30 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg"><Music size={20} /></div>
          <div>
            <p className="text-sm font-bold text-slate-950">Analytical Music Therapy</p>
            <p className="text-xs text-slate-500">Academic · Clinical · Research</p>
          </div>
        </a>
        <div className="flex rounded-full bg-slate-100 p-1 shadow-inner">
          {menus.map(([label, href]) => (
            <a key={label} href={href} className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-slate-950 hover:shadow-sm">{label}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default function App() {
  return (
    <main id="top" className="min-h-screen scroll-smooth bg-[#f7f1e7] text-slate-900">
      <Nav />

      <section className="relative overflow-hidden pb-20 pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(180,129,62,0.25),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.14),transparent_35%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="mb-5 inline-flex rounded-full border border-amber-800/20 bg-white/70 px-4 py-2 text-sm font-semibold text-amber-800 shadow-sm">분석적음악치료 · 학술 및 임상 홈페이지</p>
            <h1 className="text-5xl font-black leading-tight tracking-tight text-slate-950 md:text-7xl">Music, Psyche,<br />and Inner Growth</h1>
            <p className="mt-7 max-w-2xl text-xl leading-9 text-slate-700">즉흥연주와 상징, 언어와 정서의 연결을 통해 내면 세계를 탐색하고 성장을 돕는 분석적음악치료 공간입니다.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#clinical" className="rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl">임상 서비스 보기</a>
              <a href="#research" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow-lg transition hover:-translate-y-0.5">연구 자료 보기</a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-white/40 blur-2xl" />
            <img src={images.instruments} alt="Watercolor music therapy instruments" className="relative aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-2xl ring-1 ring-white/70" />
          </motion.div>
        </div>
      </section>

      <section id="amt" className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="AMT" title="Analytical Music Therapy 분석적음악치료" text="AMT는 치료사와 내담자의 즉흥음악을 상징적으로 활용하여, 말 이전의 감정과 내면의 움직임을 탐색하는 심리치료적 접근입니다." />
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm">
              <p className="text-lg leading-9 text-slate-700">“Analytical music therapy is the symbolic use of improvised music by the therapist and client to explore the client’s inner life and provide the proclivity for growth.”</p>
              <p className="mt-6 text-lg leading-9 text-slate-900">분석적음악치료는 치료사와 내담자의 즉흥적 음악을 상징적으로 활용하여 내담자의 내면 세계를 탐색하고 성장을 위한 가능성을 제공하는 심리치료 방법입니다.</p>
              <p className="mt-5 text-sm font-semibold text-amber-700">Priestley, 1980</p>
            </article>
            <article className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-sm">
              <p className="text-lg leading-9 text-slate-200">“Feelings not conscious enough to form words can be expressed in sound, and when the emotion is thus clothed, words are able to take over the expression of the feelings once more.”</p>
              <p className="mt-6 text-lg leading-9 text-white">말로 표현될 만큼 충분히 알아차리지 못한 느낌은 소리로 표현될 수 있습니다. 감정이 소리로 옷을 입게 되면 그때 비로소 언어가 그 감정을 표현할 수 있게 됩니다.</p>
              <p className="mt-5 text-sm font-semibold text-amber-300">Priestley, 1983</p>
            </article>
          </div>
        </div>
      </section>

      <section id="clinical" className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Clinical Service" title="누구를 위한 분석적음악치료인가?" />
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <img src={images.therapist} alt="Music therapist at piano" className="h-full min-h-[420px] rounded-[2rem] object-cover shadow-2xl" />
            <div className="grid gap-5">
              {[
                [HeartPulse, "우울, 불안, 상실, 트라우마, 대인관계, 수면, 섭식 등의 어려움이 있는 성인, 청소년, 아동"],
                [Music, "창조적 예술경험을 통해 스트레스 관리 및 자기이해와 성장을 추구하는 분"],
                [GraduationCap, "분석적음악치료에 관심이 있는 심리상담사, 예술치료사, 음악치료사, 관련 전공 학생"],
              ].map(([Icon, text]) => (
                <div key={text} className="flex gap-5 rounded-[1.5rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-800"><Icon size={22} /></div>
                  <p className="text-lg leading-8 text-slate-700">{text}</p>
                </div>
              ))}
              <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-xl">
                <h3 className="mb-5 text-2xl font-bold">세션장소와 연락처</h3>
                <div className="space-y-4 text-slate-200">
                  <p className="flex gap-3"><MapPin className="mt-1 shrink-0" size={20} /> Hansei Integrated Arts Therapy Center at Hansei University, Gunpo, Gyeonggi-do<br />경기도 군포시 소재 한세대학교 통합예술상담센터 / 서울 강북 세션 가능</p>
                  <p className="flex gap-3"><Phone className="mt-1 shrink-0" size={20} /> 031-450-5195, 031-450-5080</p>
                  <p className="flex gap-3"><Mail className="mt-1 shrink-0" size={20} /> musicpsychotherapy11@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="research" className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Research & Resources" title="분석적음악치료 사례연구와 임상 삽화" text="Case Studies and Clinical Vignettes in Analytical Music Therapy" />
          <div className="grid gap-4 md:grid-cols-2">
            {resources.map(([en, ko, author]) => (
              <article key={en} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <p className="font-bold leading-7 text-slate-950">{en}</p>
                <p className="mt-2 leading-7 text-slate-600">{ko}</p>
                <p className="mt-4 text-sm font-semibold text-amber-700">{author}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 rounded-full bg-amber-50 px-6 py-4 text-center font-semibold text-amber-800">More updates to come soon · 추후 업데이트 예정</p>
        </div>
      </section>

      <section id="board" className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Board" title="공지 및 워크숍" text="분석적음악치료 관련 워크숍, 연구 모임, 임상 교육 소식을 안내합니다." />
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl">
              <div className="mb-6 flex items-center gap-3"><MessageSquare className="text-amber-300" /><h3 className="text-2xl font-bold">최근 공지</h3></div>
              <div className="space-y-5">
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm font-semibold text-amber-200">Workshop</p>
                  <p className="mt-2 text-xl font-bold">Music and the Shadow</p>
                  <p className="mt-2 text-slate-300">분석적음악치료 워크숍 안내</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm font-semibold text-amber-200">Contact</p>
                  <p className="mt-2 text-slate-300">신청: 이름, 소속, 연락처 기재 후 이메일 신청</p>
                </div>
              </div>
            </div>
            <img src={images.workshop} alt="Music and the Shadow workshop poster" className="rounded-[2rem] object-cover shadow-2xl ring-1 ring-white/70" />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-5 py-12 text-center lg:px-8">
        <p className="text-lg font-bold text-slate-950">AMT Therapist: Mi Hyun Bae, PhD, FAMI</p>
        <p className="mt-3 text-slate-600">Certified Analytical Music Therapist, Molloy University · Certified GIM Therapist, Association for Music and Imagery · GIM Primary Trainer, Atlantis Institute for Consciousness and Music</p>
      </footer>
    </main>
  );
}
