import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="shell bg-grey-50 pt-20 pb-12 md:pt-28">
      <h1 className="type-h1">This page doesn’t exist</h1>
      <p className="type-body mt-3 mb-8 text-grey-700">
        The link may be old, or the project may have moved.
      </p>
      <Button href="/projects">View all projects</Button>
    </div>
  );
}
