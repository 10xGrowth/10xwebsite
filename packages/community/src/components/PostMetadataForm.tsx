'use client';

import type { PostType } from '@platform/db';

interface PostMetadataFormProps {
  postType: PostType;
  metadata: Record<string, string>;
  onChange: (metadata: Record<string, string>) => void;
}

function Field({ label, name, value, onChange, placeholder, type = 'text' }: {
  label: string;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-muted-foreground px-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        className="w-full text-sm border border-border rounded-lg px-3 py-2 bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}

export function PostMetadataForm({ postType, metadata, onChange }: PostMetadataFormProps) {
  const set = (key: string, value: string) => onChange({ ...metadata, [key]: value });
  const get = (key: string) => metadata[key] ?? '';

  if (postType === 'event') {
    return (
      <div className="space-y-3">
        <Field label="Event Date" name="eventDate" value={get('eventDate')} onChange={set} type="datetime-local" />
        <Field label="Location" name="eventLocation" value={get('eventLocation')} onChange={set} placeholder="Online / City, Country" />
        <Field label="Registration URL" name="registrationUrl" value={get('registrationUrl')} onChange={set} placeholder="https://..." />
      </div>
    );
  }

  if (postType === 'job') {
    return (
      <div className="space-y-3">
        <Field label="Company" name="company" value={get('company')} onChange={set} placeholder="Company name" />
        <Field label="Role" name="role" value={get('role')} onChange={set} placeholder="Job title" />
        <Field label="Location" name="location" value={get('location')} onChange={set} placeholder="Remote / City, Country" />
        <Field label="Salary Range" name="salaryRange" value={get('salaryRange')} onChange={set} placeholder="e.g. ₹8-12 LPA" />
        <Field label="Job Type" name="jobType" value={get('jobType')} onChange={set} placeholder="Full-time / Part-time / Contract" />
        <Field label="Application Deadline" name="deadline" value={get('deadline')} onChange={set} type="date" />
      </div>
    );
  }

  if (postType === 'internship') {
    return (
      <div className="space-y-3">
        <Field label="Company" name="company" value={get('company')} onChange={set} placeholder="Company name" />
        <Field label="Role" name="role" value={get('role')} onChange={set} placeholder="Internship role" />
        <Field label="Duration" name="duration" value={get('duration')} onChange={set} placeholder="e.g. 3 months" />
        <Field label="Stipend" name="stipend" value={get('stipend')} onChange={set} placeholder="e.g. ₹15,000/month or Unpaid" />
        <Field label="Application Deadline" name="deadline" value={get('deadline')} onChange={set} type="date" />
      </div>
    );
  }

  if (postType === 'fellowship') {
    return (
      <div className="space-y-3">
        <Field label="Fund / Program Name" name="fundName" value={get('fundName')} onChange={set} placeholder="Fellowship name" />
        <Field label="Amount" name="amount" value={get('amount')} onChange={set} placeholder="e.g. ₹5L grant" />
        <Field label="Application Deadline" name="applicationDeadline" value={get('applicationDeadline')} onChange={set} type="date" />
        <Field label="Eligibility" name="eligibility" value={get('eligibility')} onChange={set} placeholder="Who can apply?" />
      </div>
    );
  }

  if (postType === 'investment') {
    return (
      <div className="space-y-3">
        <Field label="Sector" name="sector" value={get('sector')} onChange={set} placeholder="e.g. SaaS, Climate Tech" />
        <Field label="Stage" name="stage" value={get('stage')} onChange={set} placeholder="e.g. Pre-seed, Seed, Series A" />
        <Field label="Amount Range" name="amountRange" value={get('amountRange')} onChange={set} placeholder="e.g. ₹25L - ₹1Cr" />
        <Field label="Contact Email" name="contactEmail" value={get('contactEmail')} onChange={set} type="email" placeholder="investor@example.com" />
      </div>
    );
  }

  if (postType === 'solution') {
    return (
      <div className="space-y-3">
        <Field label="Problem Statement" name="problemStatement" value={get('problemStatement')} onChange={set} placeholder="What problem does this solve?" />
        <Field label="Solution URL" name="solutionUrl" value={get('solutionUrl')} onChange={set} placeholder="https://..." />
        <Field label="Category" name="category" value={get('category')} onChange={set} placeholder="e.g. EdTech, FinTech" />
      </div>
    );
  }

  if (postType === 'learning') {
    return (
      <div className="space-y-3">
        <Field label="Resource URL" name="resourceUrl" value={get('resourceUrl')} onChange={set} placeholder="https://..." />
        <Field label="Resource Type" name="resourceType" value={get('resourceType')} onChange={set} placeholder="Article / Video / Course / Book" />
        <Field label="Difficulty" name="difficulty" value={get('difficulty')} onChange={set} placeholder="Beginner / Intermediate / Advanced" />
      </div>
    );
  }

  if (postType === 'problem') {
    return (
      <div className="space-y-3">
        <Field label="Domain" name="domain" value={get('domain')} onChange={set} placeholder="e.g. Healthcare, Education" />
        <Field label="Severity" name="severity" value={get('severity')} onChange={set} placeholder="Low / Medium / High / Critical" />
        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground px-1">Status</label>
          <select
            value={get('status') || 'open'}
            onChange={(e) => set('status', e.target.value)}
            className="w-full text-sm border border-border rounded-lg px-3 py-2 bg-background text-foreground"
          >
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="solved">Solved</option>
          </select>
        </div>
      </div>
    );
  }

  if (postType === 'knowledge') {
    return (
      <div className="space-y-1">
        <label className="text-xs font-medium text-muted-foreground px-1">Tags (comma-separated)</label>
        <input
          type="text"
          value={get('tags')}
          onChange={(e) => set('tags', e.target.value)}
          placeholder="e.g. productivity, AI, startup"
          className="w-full text-sm border border-border rounded-lg px-3 py-2 bg-background text-foreground placeholder:text-muted-foreground"
        />
      </div>
    );
  }

  return null;
}
