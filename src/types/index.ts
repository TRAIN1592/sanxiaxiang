export interface Section {
  title: string;
  content: string;
  image?: string;
}

export interface VideoItem {
  title: string;
  src: string;
  poster?: string;
}

export interface PPTSlide {
  title: string;
  content: string;
  image?: string;
  background?: string;
}

export interface ModuleData {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  sections: Section[];
  videos: VideoItem[];
  ppt: PPTSlide[];
}
