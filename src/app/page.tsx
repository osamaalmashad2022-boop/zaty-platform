import { getAllUnits } from '@/content';
import type { UnitPack } from '@/types/curriculum';
import { HomeClient, type HomeUnitSummary } from './_components/HomeClient';

function summarizeUnits(units: UnitPack[]): HomeUnitSummary[] {
  return units.map((unit) => ({
    id: unit.id,
    number: unit.number,
    title: unit.title,
    description: unit.description,
    textbookPages: unit.textbookPages,
    stations: unit.stations.map((station) => ({
      id: station.id,
      number: station.number,
      title: station.title,
      description: station.description,
      access: station.access,
      status: station.status,
      quizCount: station.quizBank.length,
      flashcardsCount: station.flashcards.length,
      lessons: station.lessons.map((lesson) => ({
        id: lesson.id,
        title: lesson.title,
        durationMin: lesson.durationMin,
      })),
    })),
  }));
}

export default function HomePage() {
  const unitsByCourse = {
    'prep3-term1': summarizeUnits(getAllUnits('prep3-term1')),
    'prep3-term2': summarizeUnits(getAllUnits('prep3-term2')),
  };
  return <HomeClient unitsByCourse={unitsByCourse} />;
}
