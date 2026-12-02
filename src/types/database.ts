export type UserRole = "admin" | "client" | "user";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  avatar_url: string | null;
  phone: string | null;
  company_name: string | null;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  division: "technologies" | "digital";
  short_description: string;
  overview: string;
  cover_image: string | null;
  problems_addressed: string[];
  approach: string;
  technologies: string[];
  key_features: string[];
  development_process: { step: string; title: string; description: string }[];
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  cover_image: string | null;
  syllabus: { module: string; topics: string[] }[];
  technologies: string[];
  duration: string;
  mode: string;
  eligibility: string;
  fee: string | null;
  learning_outcomes: string[];
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Internship {
  id: string;
  title: string;
  slug: string;
  category: "Technical" | "Non-Technical";
  description: string;
  cover_image: string | null;
  eligibility: string;
  duration: string;
  mode: string;
  fees_label?: string | null;
  pricing_online?: number | null;
  pricing_offline?: number | null;
  certificate_included?: boolean;
  technologies: string[];
  responsibilities?: string[];
  requirements?: string[];
  outcomes?: string[];
  sample_projects?: string[];
  faqs?: { question: string; answer: string }[];
  application_process: string[];
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface TrainingProgram {
  id: string;
  title: string;
  slug: string;
  duration: string;
  fees: string;
  certification: string;
  projects: string;
  trainer: string;
  description: string | null;
  technologies: string[];
  cover_image: string | null;
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  cover_image: string | null;
  technologies: string[];
  challenges: string;
  solutions: string;
  key_features: string[];
  demo_url: string | null;
  github_url: string | null;
  impact?: string | null;
  is_reference_blueprint: boolean;
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Job {
  id: string;
  title: string;
  slug: string;
  category: string;
  employment_type: string;
  location: string;
  experience?: string | null;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  skills: string[];
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface JobApplication {
  id: string;
  job_id: string | null;
  job_title?: string;
  full_name: string;
  email: string;
  phone: string;
  portfolio_url: string | null;
  experience?: string | null;
  cover_letter: string | null;
  resume_path: string;
  status: "new" | "reviewing" | "shortlisted" | "rejected" | "hired";
  created_at: string;
  updated_at: string;
}

export interface InternshipApplication {
  id: string;
  internship_id: string | null;
  internship_title?: string;
  full_name: string;
  email: string;
  phone: string;
  college?: string | null;
  degree?: string | null;
  branch?: string | null;
  passing_year?: string | null;
  education: string;
  mode_preference: string;
  statement: string | null;
  resume_path: string | null;
  status: "new" | "reviewing" | "accepted" | "rejected";
  created_at: string;
  updated_at: string;
}

export interface Enquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  company_name: string | null;
  required_service: string;
  project_description: string;
  budget_range: string | null;
  source: string;
  status: "new" | "contacted" | "in_progress" | "closed";
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  user_id: string | null;
  company_name: string;
  contact_name: string;
  email: string;
  phone: string | null;
  industry: string | null;
  notes: string | null;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
}

export interface ClientProject {
  id: string;
  client_id: string;
  title: string;
  description: string | null;
  status: "planning" | "in_progress" | "review" | "completed" | "on_hold";
  progress: number;
  start_date: string | null;
  target_date: string | null;
  latest_update: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProjectMilestone {
  id: string;
  project_id: string;
  title: string;
  description: string | null;
  status: "pending" | "in_progress" | "completed";
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProjectDocument {
  id: string;
  project_id: string;
  client_id: string;
  title: string;
  file_path: string;
  file_type: string | null;
  file_size: number | null;
  uploaded_by: string | null;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  author_name: string;
  read_time?: string | null;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface SiteSetting {
  id: string;
  key: string;
  value: Record<string, unknown>;
  updated_at: string;
}
