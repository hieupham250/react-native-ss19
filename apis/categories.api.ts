import axiosInstance from "@/utils/axiosInstance";

export const getAllCategories = async () => {
  const response = await axiosInstance.get("/article-categories/all");

  return response.data;
};
