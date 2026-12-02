import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import remarkDirective from "remark-directive";
import { visit } from "unist-util-visit";
import type { DatosCapitulo } from "@/types/guia";

function remarkEjercicio() {
  return (tree: any) => {
    visit(tree, (node: any) => {
      if (node.type === "containerDirective" && node.name === "ejercicio") {
        node.data = {
          ...node.data,
          hName: "div",
          hProperties: {
            ...node.data?.hProperties,
            className: "ejercicio-capitulo",
          },
        };
      }
    });
  };
}

export async function leerCapitulo(
  guiaSlug: string,
  capituloSlug: string,
): Promise<DatosCapitulo> {
  const ruta = path.join(
    process.cwd(),
    "src",
    "data",
    "capitulos",
    guiaSlug,
    `${capituloSlug}.md`,
  );

  const archivo = await fs.readFile(ruta, "utf-8");
  const resultado = matter(archivo);

  const data = resultado.data as DatosCapitulo;
  const content = resultado.content;

  const contenidoHtml = await remark()
    .use(remarkDirective)
    .use(remarkEjercicio)
    .use(remarkRehype)
    .use(rehypeStringify)
    .process(content);

  return {
    ...data,
    contenido: contenidoHtml.toString(),
  };
}

export async function listarCapitulos(guiaSlug: string) {
  const carpeta = path.join(
    process.cwd(),
    "src",
    "data",
    "capitulos",
    guiaSlug,
  );

  let archivos: string[];

  try {
    archivos = await fs.readdir(carpeta);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }

  const capitulos = await Promise.all(
    archivos
      .filter((archivo) => archivo.endsWith(".md"))
      .map(async (archivo) => {
        const ruta = path.join(carpeta, archivo);
        const contenido = await fs.readFile(ruta, "utf-8");
        const { data } = matter(contenido);

        return {
          id: data.id as string,
          slug: data.slug as string,
          titulo: data.titulo as string,
          descripcion: data.descripcion as string,
          frase: data.frase as string,
          orden: data.orden as number,
        };
      }),
  );

  return capitulos.sort((a, b) => a.orden - b.orden);
}
