import axiosInstance from "@/utils/axiosInstance";

export const getAllPosts = async () => {
  const response = await axiosInstance.get("/articles");
  return response.data;
};

export const getPostById = async (id: number) => {
  const response = await axiosInstance.get(`/articles/${id}`);
  return response.data;
};

export const getAllPostsSaved = async () => {
  const response = await axiosInstance.get("/articles/me/saved");
  return response.data;
};

export const updateSavedPost = async (data: any) => {
  const response = await axiosInstance.post(`/articles/${data.id}/save`, data);
  return response.data;
};

export const getAllPostsByMe = async () => {
  const response = await axiosInstance.get("/articles/me/all");
  return response.data;
};

export const addPost = async (data: any) => {
  const response = await axiosInstance.post("/articles", data);
  return response.data;
};

export const updatePost = async (data: any) => {
  const response = await axiosInstance.put(`/articles/${data.id}`, data);
  return response.data;
};

export const deletePost = async (id: string) => {
  const response = await axiosInstance.delete(`/articles/${id}`);
  return response.data;
};
