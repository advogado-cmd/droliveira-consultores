// Imagens do site. Fotos do consultor sao reais; as demais sao imagens livres (CC0/dominio publico)
// tratadas em duotone navy, conforme o tratamento previsto no sistema de identidade.
import type { Sector } from "@/content/types";

export const PHOTOS = {
  services: "/images/servicos.jpg",
  method: "/images/metodo.png",
  investors: "/images/investidores.jpg",
  ma: "/images/ma.jpg",
  contact: "/images/contato.jpg",
  blog: "/images/blog.jpg",
  people: "/images/people.jpg",
} as const;

export const SECTOR_PHOTO: Record<Sector["key"], string> = {
  hospitais: "/images/hospitais.jpg",
  odontologia: "/images/odontologia.jpg",
  veterinaria: "/images/veterinaria.jpg",
  estetica: "/images/estetica.jpg",
  laboratorios: "/images/laboratorios.jpg",
};
