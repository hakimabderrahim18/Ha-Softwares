import AcademyHero from '../../components/academy/AcademyHero';
import AcademyCourses from '../../components/academy/AcademyCourses';
import AcademyCurriculum from '../../components/academy/AcademyCurriculum';
import AcademyCareer from '../../components/academy/AcademyCareer';
import AcademyCTA from '../../components/academy/AcademyCTA';
import AcademyEnroll from '../../components/academy/AcademyEnroll';

export default function AcademyPage() {
  return (
    <>
      <AcademyHero />
      <AcademyCourses />
      <AcademyCurriculum />
      <AcademyCareer />
      <AcademyCTA />
      <AcademyEnroll />
    </>
  );
}
