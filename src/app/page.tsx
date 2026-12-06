import { getActivePhase1CoursePack } from '@/content';
import { LibraryClient } from './_components/LibraryClient';

export default function HomePage() {
  const coursePack = getActivePhase1CoursePack();
  return <LibraryClient coursePack={coursePack} />;
}
