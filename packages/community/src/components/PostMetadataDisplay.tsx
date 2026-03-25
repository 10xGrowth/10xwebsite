import type { PostType } from '@platform/db';

interface PostMetadataDisplayProps {
  postType: PostType;
  metadata: Record<string, unknown>;
}

function Row({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex gap-2 text-xs">
      <span className="text-muted-foreground min-w-[80px]">{label}:</span>
      <span className="text-foreground font-medium">{value}</span>
    </div>
  );
}

export function PostMetadataDisplay({ postType, metadata }: PostMetadataDisplayProps) {
  const get = (key: string) => metadata[key] as string | undefined;

  if (postType === 'event') {
    return (
      <div className="mt-3 p-3 rounded-xl bg-muted/50 border border-border space-y-1">
        <Row label="Date" value={get('eventDate')} />
        <Row label="Location" value={get('eventLocation')} />
        {get('registrationUrl') && (
          <a href={get('registrationUrl')} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">
            Register &rarr;
          </a>
        )}
      </div>
    );
  }

  if (postType === 'job' || postType === 'internship') {
    return (
      <div className="mt-3 p-3 rounded-xl bg-muted/50 border border-border space-y-1">
        <Row label="Company" value={get('company')} />
        <Row label="Role" value={get('role')} />
        <Row label="Location" value={get('location')} />
        <Row label={postType === 'job' ? 'Salary' : 'Stipend'} value={get(postType === 'job' ? 'salaryRange' : 'stipend')} />
        {postType === 'internship' && <Row label="Duration" value={get('duration')} />}
        {postType === 'job' && <Row label="Type" value={get('jobType')} />}
        <Row label="Deadline" value={get('deadline')} />
      </div>
    );
  }

  if (postType === 'fellowship') {
    return (
      <div className="mt-3 p-3 rounded-xl bg-muted/50 border border-border space-y-1">
        <Row label="Program" value={get('fundName')} />
        <Row label="Amount" value={get('amount')} />
        <Row label="Deadline" value={get('applicationDeadline')} />
        <Row label="Eligibility" value={get('eligibility')} />
      </div>
    );
  }

  if (postType === 'investment') {
    return (
      <div className="mt-3 p-3 rounded-xl bg-muted/50 border border-border space-y-1">
        <Row label="Sector" value={get('sector')} />
        <Row label="Stage" value={get('stage')} />
        <Row label="Amount" value={get('amountRange')} />
        <Row label="Contact" value={get('contactEmail')} />
      </div>
    );
  }

  if (postType === 'solution') {
    return (
      <div className="mt-3 p-3 rounded-xl bg-muted/50 border border-border space-y-1">
        <Row label="Problem" value={get('problemStatement')} />
        <Row label="Category" value={get('category')} />
        {get('solutionUrl') && (
          <a href={get('solutionUrl')} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">
            View Solution &rarr;
          </a>
        )}
      </div>
    );
  }

  if (postType === 'learning') {
    return (
      <div className="mt-3 p-3 rounded-xl bg-muted/50 border border-border space-y-1">
        <Row label="Type" value={get('resourceType')} />
        <Row label="Level" value={get('difficulty')} />
        {get('resourceUrl') && (
          <a href={get('resourceUrl')} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">
            Open Resource &rarr;
          </a>
        )}
      </div>
    );
  }

  if (postType === 'problem') {
    return (
      <div className="mt-3 p-3 rounded-xl bg-muted/50 border border-border space-y-1">
        <Row label="Domain" value={get('domain')} />
        <Row label="Severity" value={get('severity')} />
        <Row label="Status" value={get('status')} />
      </div>
    );
  }

  if (postType === 'knowledge' && metadata['tags']) {
    const rawTags = metadata['tags'];
    const tags = Array.isArray(rawTags) 
      ? rawTags 
      : (typeof rawTags === 'string' ? rawTags.split(',').map((t) => t.trim()).filter(Boolean) : []);
    if (tags.length === 0) return null;
    return (
      <div className="mt-2 flex flex-wrap gap-1">
        {tags.map((tag) => (
          <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
            #{tag}
          </span>
        ))}
      </div>
    );
  }

  return null;
}
