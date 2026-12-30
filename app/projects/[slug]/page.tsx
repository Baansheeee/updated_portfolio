import { ProjectDetail } from '../../../components/project-detail';
import { projects } from '../../../lib/data';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ProjectDetail slug={(await params).slug} />;
}
