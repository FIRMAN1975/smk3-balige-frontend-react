import axios from 'axios';

const API_URL = 'http://localhost:3002/portfolios';

export interface Portfolio {
  id: number;
  title: string;
  description: string;
  studentName: string;
  major: string;
  category: string;
  skill: string;
  image?: string;
  createdAt: string;
}

export interface CreatePortfolioDto {
  title: string;
  description: string;
  studentName: string;
  major: string;
  category: string;
  skill: string;
  image?: string;
}


export const portfolioApi = {
  getAll: () => axios.get<Portfolio[]>(API_URL),
  getOne: (id: number) => axios.get<Portfolio>(`${API_URL}/${id}`),
  create: (data: CreatePortfolioDto) => axios.post<Portfolio>(API_URL, data),
  update: (id: number, data: Partial<CreatePortfolioDto>) => axios.put<Portfolio>(`${API_URL}/${id}`, data),
  delete: (id: number) => axios.delete(`${API_URL}/${id}`),
};