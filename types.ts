
export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  repoUrl: string;
}

export interface Skill {
  name: string;
  icon: JSX.Element;
}

export interface TerminalLine {
    type: 'input' | 'output';
    content: string;
}
