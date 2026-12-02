import { Link } from "react-router-dom";
import {
  Activity,
  CircleCheck,
  Droplets,
  Gauge,
  Settings2,
  ShieldCheck,
  Wrench,
} from "../components/icons";
import Telemetry from "../components/Telemetry";
import { IndustrialWaterFlowHero } from "../../components/ui/industrial-water-flow";
import ProcessFlow from "../components/ProcessFlow";
import ServiceList from "../components/ServiceList";
import { CaseList } from "../components/CaseList";
import AuditForm from "../components/AuditForm";
import { DemoNotice, FAQ, SectionHeading } from "../components/UI";
export default function HomePage() {
  return (
    <>
      <IndustrialWaterFlowHero />
      <div className="industry-strip">
        <div className="container">
          <span className="industry-strip-label">
            ENGINEERED FOR YOUR INDUSTRY
          </span>
          <div>
            <span>반도체·전자</span>
            <span>제약·바이오</span>
            <span>발전·담수화</span>
            <span>식품·정밀화학</span>
          </div>
        </div>
      </div>
      <section className="section surface home-operations">
        <div className="container home-operations-layout">
          <div className="home-operations-copy">
            <span className="eyebrow">
              FROM PURE WATER TO STABLE OPERATIONS
            </span>
            <h2>
              깨끗한 흐름이
              <br />
              안정적인 공정으로 이어지도록.
            </h2>
            <p>
              원수의 특성부터 사용 지점의 수질까지.
              <br />
              설계와 정밀 진단, 운영·유지관리를 하나의 흐름으로 연결합니다.
            </p>
            <Link className="text-link" to="/maintenance">
              운영·유지관리 살펴보기
            </Link>
          </div>
          <Telemetry />
        </div>
      </section>
      <section className="section" id="engineering">
        <div className="container">
          <SectionHeading
            eyebrow="ENGINEERING, THROUGH THE ENTIRE LIFECYCLE"
            title="설비의 시작부터, 안정적인 운영까지"
            description="원수 조건과 요구 수질을 바탕으로 공정 전체를 검토합니다."
          />
          <div className="capability-strip">
            {[
              [Droplets, "RO + EDI", "순수·초순수 제조 공정"],
              [Gauge, "DATA", "차압·유량·전도도 진단"],
              [Settings2, "CIP & O&M", "세정부터 설비 유지관리"],
            ].map(([Icon, a, b]) => {
              const I = Icon as typeof Droplets;
              return (
                <div key={String(a)}>
                  <I size={22} strokeWidth={1.6} />
                  <div>
                    <strong>{String(a)}</strong>
                    <span>{String(b)}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <ProcessFlow />
          <DemoNotice>
            공정 구성 및 센서 항목은 첨부 자료 기반의 예시이며, 실제 설비 조건에
            따라 달라집니다.
          </DemoNotice>
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="현장의 조건에 맞는 엔지니어링"
            description="도입, 점검, 개선. 설비의 각 단계에 필요한 서비스를 살펴보세요."
            link={["/solutions", "설비 솔루션 보기"]}
          />
          <ServiceList />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="DIAGNOSIS & IMPROVEMENT"
            title="데이터로 살펴보는 공정 개선"
            description="문제 진단부터 조치까지, 산업별 수질 관리 사례의 구성 예시입니다."
            link={["/cases", "전체 사례 보기"]}
          />
          <CaseList />
          <DemoNotice>
            아래 사례와 개선 수치는 첨부 자료의 예시입니다. 실제 고객사 및
            검증된 수행 실적이 아닙니다.
          </DemoNotice>
          <div className="assurance-strip">
            <ShieldCheck size={25} />
            <div>
              <h3>수질과 운영 조건을 먼저 확인합니다.</h3>
              <p>
                진단 결과와 현장 조건에 따라 적용 범위와 관리 기준을 협의합니다.
              </p>
            </div>
            <Link to="/support" className="text-link">
              지원 범위 확인
            </Link>
          </div>
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHeading
            eyebrow="WHY CLEANWATERLABS"
            title="설비보다 먼저, 공정을 이해합니다"
            description="36년 수처리 엔지니어링 경력을 바탕으로 현장의 조건부터 검토합니다."
          />
          <div className="principles">
            {[
              [
                Wrench,
                "현장을 고려한 설계",
                "설치 공간, 배관, 운전 패턴과 유지관리 동선을 함께 검토합니다.",
              ],
              [
                Activity,
                "데이터를 통한 판단",
                "차압과 유량, 수질 변화 등 기록을 바탕으로 필요한 조치를 검토합니다.",
              ],
              [
                CircleCheck,
                "명확한 관리 범위",
                "점검 항목과 주기, 소모품 교체 범위를 현장 조건에 맞춰 정합니다.",
              ],
            ].map(([Icon, title, desc]) => {
              const I = Icon as typeof Wrench;
              return (
                <article key={String(title)}>
                  <I size={25} strokeWidth={1.6} />
                  <h3>{String(title)}</h3>
                  <p>{String(desc)}</p>
                </article>
              );
            })}
          </div>
          <div className="customer-perspective">
            <span className="eyebrow">CUSTOMER PERSPECTIVE</span>
            <h3>고객의 검토 기준을 중심에 둡니다.</h3>
            <div>
              <span>요구 수질 충족 여부</span>
              <span>공정과 설비의 적합성</span>
              <span>운영·유지관리 범위</span>
            </div>
            <p>
              실제 고객 인터뷰와 후기는 확인된 자료가 제공되면 이 영역에
              반영합니다.
            </p>
          </div>
        </div>
      </section>
      <FAQ />
      <AuditForm />
    </>
  );
}
