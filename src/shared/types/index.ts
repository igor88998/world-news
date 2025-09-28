export interface NewsArticle {
  uri: string;
  lang: string;
  isDuplicate: boolean;
  date: string;
  time: string;
  dateTime: string;
  dateTimePub: string;
  dataType: string;
  sim: number;
  url: string;
  title: string;
  body: string;
  source: {
    uri: string;
    dataType: string;
    title: string;
  };
  authors: any[];
  concepts?: Array<{
    uri: string;
    type: string;
    score: number;
    label: { [key: string]: string };
  }>;
  image?: string;
  eventUri?: string | null;
  shares?: any;
  sentiment: number;
  wgt: number;
  relevance: number;
}

export interface NewsResponse {
  articles?:
    | {
        results: NewsArticle[];
        totalResults: number;
      }
    | NewsArticle[]; // Can be either structured response or direct array
  status?: string;
  totalResults?: number;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalResults: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface NewsSearchParams {
  keyword?: string;
  query?: string;
  language?: string;
  articlesSortBy?: 'date' | 'rel' | 'socialScore';
  articlesSortByAsc?: boolean;
  articlesCount?: number;
  articlesPage?: number;
  dateStart?: string;
  dateEnd?: string;
  sourceLocationUri?: string[];
  categoryUri?: string[];
}

export interface NewsCategory {
  id: string;
  name: string;
  value: string;
}

export type NewsQueryOptions = {
  queryKey: string[];
  queryFn: () => Promise<NewsResponse>;
  enabled?: boolean;
  staleTime?: number;
  refetchOnWindowFocus?: boolean;
};
