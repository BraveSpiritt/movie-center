export interface TrendingItem {
  Id: string;
  Title: string;
  CoverImage: string;
  TitleImage: string;
  Date: string;
  ReleaseYear: string;
  MpaRating: string;
  Category: string;
  Duration: string;
  VideoUrl: string;
  Description: string;
}
export type MovieInfo = {
  coverImage: string;
  year: string;
  mpaRating: string;
  duration: string;
};
export interface MainContentProps {
  item: TrendingItem | null;
}

export interface TrendingNowProps {
  items: TrendingItem[];
  onSelect: (item: TrendingItem) => void;
}
