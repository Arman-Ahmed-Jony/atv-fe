import apiClient from './axios';

export interface Video {
  id: number;
  title: string;
  description: string | null;
  file_path: string;
  file_url: string | null;
  stream_url: string | null;
  download_url: string | null;
  file_size: number;
  file_size_human: string | null;
  duration: number | null;
  mime_type: string;
  thumbnail_path: string | null;
  thumbnail_url: string | null;
  user_id: number;
  created_at: string;
  updated_at: string;
}

export interface PaginatedVideosResponse {
  data: Video[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number | null;
    last_page: number;
    path: string;
    per_page: number;
    to: number | null;
    total: number;
  };
}

export interface CreateVideoData {
  video: File;
  title: string;
  description?: string | undefined;
}

export interface CreateVideoResponse {
  message: string;
  video: Video;
}

// List videos API
export const listVideos = async (page = 1): Promise<PaginatedVideosResponse> => {
  const response = await apiClient.get<PaginatedVideosResponse>('/videos', {
    params: { page },
  });
  return response.data;
};

// Create/Upload video API
export const createVideo = async (data: CreateVideoData): Promise<CreateVideoResponse> => {
  const formData = new FormData();
  formData.append('video', data.video);
  formData.append('title', data.title);
  if (data.description) {
    formData.append('description', data.description);
  }

  const response = await apiClient.post<CreateVideoResponse>('/videos', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};
