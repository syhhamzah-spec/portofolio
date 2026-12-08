export type Lang = 'id' | 'en';

export interface LocalizedText {
  id: string;
  en: string;
}

export type SectionId = 'tentang' | 'rekam-jejak' | 'proyek' | 'sertifikasi' | 'kontak';

export type ProjectCategory = 'network' | 'rf-optical';

export interface ProjectMediaItem {
  src: string;
  caption: LocalizedText;
  alt: LocalizedText;
}

export interface ProjectItem {
  id: string;
  index: string;
  category: ProjectCategory;
  flagship?: boolean;
  title: LocalizedText;
  period: LocalizedText;
  affiliation: string;
  collaborators?: string;
  summary: LocalizedText;
  highlights: { id: string[]; en: string[] };
  technologies: string[];
  hasTopologyDiagram?: boolean;
  media: ProjectMediaItem[];
}

export interface CapabilityItem {
  index: string;
  title: LocalizedText;
  details: LocalizedText;
  evidence: string[];
}

export interface TimelineEntry {
  id: string;
  kind: 'experience' | 'education';
  period: LocalizedText;
  duration?: LocalizedText;
  title: LocalizedText;
  organization: string;
  employmentType?: LocalizedText;
  location: string;
  description: LocalizedText;
}

export type CertCategory = 'network-cloud' | 'ai' | 'security-safety';

export interface CertificationItem {
  id: string;
  category: CertCategory;
  name: string;
  issuer: string;
  issued: LocalizedText;
  expires?: LocalizedText;
  credentialId?: string;
  credentialUrl?: string;
  summary: LocalizedText;
}
