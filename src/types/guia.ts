export type Guia = {
  slug: string;
  titulo: string;
  descripcion: string;
  introduccion: string;
  imagen: string;
};

export type DatosCapitulo = {
  id: string;
  slug: string;
  titulo: string;
  descripcion: string;
  frase: string;
  contenido: string;
  orden: number;
};
