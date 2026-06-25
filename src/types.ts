/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Pet {
  nome: string;
  especie: string;
  idade: string;
  cuidados: string;
  quais: string;
  fotos?: string[];
}

export interface Sitter {
  id: number;
  nome: string;
  rating: number;
  reviews: number;
  preco: number;
  distancia: string;
  tags: string[];
  bio: string;
  x: number;
  y: number;
  avatar: string;
  animaisAtendidos: string;
  espacoOfertado: string;
  quantidadePetsCuidados: number;
  comentarios: {
    autor: string;
    nota: number;
    data: string;
    texto: string;
    resposta?: string; 
  }[];
}

export interface TrackerStep {
  id: string;
  title: string;
  description: string;
  time: string;
  done: boolean;
  active: boolean;
  emoji: string;
}

export interface TrackerMessage {
  id: string;
  sender: 'cuidador' | 'dono';
  text: string;
  time: string;
}

export interface Booking {
  id: string;
  sitter: Sitter;
  pets: Pet[];
  startDate: string;
  endDate: string;
  status: 'pendente' | 'em_andamento' | 'concluido' | 'cancelado';
  createdAt: string;
  // Live tracking details
  trackerSteps?: TrackerStep[];
  trackerMessages?: TrackerMessage[];
}

export interface CommissionMessage {
  id: string;
  sender: 'sitter' | 'client';
  text: string;
  time: string;
}

export interface Commission {
  id: string;
  clientName: string;
  clientAvatar: string;
  sitterName: string;
  sitterAvatar: string;
  petName: string;
  petEspecie: string;
  petDetails: string;
  dates: string;
  price: number;
  status: 'pendente' | 'negociando' | 'aceito' | 'recusado';
  messages: CommissionMessage[];
  clientLocation?: { x: number; y: number; address: string };
  foodInstructions?: string;
}
