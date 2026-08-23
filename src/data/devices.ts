import type { Device } from '../models'

export const devices: Device[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    model: 'A3102',
    brandId: 1,
    categoryId: 1,
    releaseDate: '2023-09-22',
    description:
      'Smartphone de gama alta con chasis de titanio, sistema de cámaras Pro y chip A17 Pro. Datos de demostración para el catálogo académico.',
    review:
      'Rendimiento sólido en tareas diarias y fotografía. La autonomía es adecuada para un día de uso mixto. Reseña editorial de demostración.',
    price: 1199,
  },
  {
    id: 2,
    name: 'Galaxy S24',
    model: 'SM-S921B',
    brandId: 2,
    categoryId: 1,
    releaseDate: '2024-01-24',
    description:
      'Smartphone Android con pantalla Dynamic AMOLED, funciones de IA en el dispositivo y carga rápida. Datos de demostración.',
    review:
      'Pantalla excelente y software fluido. Las funciones de IA son útiles en escenarios puntuales. Reseña editorial de demostración.',
    price: 899,
  },
  {
    id: 3,
    name: 'iPhone 14',
    model: 'A2882',
    brandId: 1,
    categoryId: 1,
    releaseDate: '2022-09-16',
    description:
      'Smartphone de generación anterior con buen equilibrio entre precio y prestaciones. Datos de demostración.',
    review:
      'Sigue siendo una opción válida si no se necesita el último chip. Cámara estable en condiciones de luz media. Reseña editorial de demostración.',
    price: 699,
  },
  {
    id: 4,
    name: 'MacBook Air 13',
    model: 'A3113',
    brandId: 1,
    categoryId: 2,
    releaseDate: '2024-03-08',
    description:
      'Portátil ultraportátil con chip M3, pantalla Liquid Retina de 13 pulgadas y chasis de aluminio. Datos de demostración.',
    review:
      'Silencioso, ligero y con autonomía destacable para estudio o trabajo ofimático. Reseña editorial de demostración.',
    price: 1299,
  },
  {
    id: 5,
    name: 'XPS 15',
    model: '9530',
    brandId: 3,
    categoryId: 2,
    releaseDate: '2024-04-15',
    description:
      'Portátil Windows de 15 pulgadas orientado a productividad y creación de contenido. Datos de demostración.',
    review:
      'Pantalla nítida y teclado cómodo. El equipo puede calentarse bajo carga sostenida. Reseña editorial de demostración.',
    price: 1799,
  },
  {
    id: 6,
    name: 'Galaxy Book4',
    model: 'NP750XGK',
    brandId: 2,
    categoryId: 2,
    releaseDate: '2024-02-10',
    description:
      'Portátil Samsung para uso cotidiano, con integración al ecosistema Galaxy. Datos de demostración.',
    review:
      'Buen compañero para oficina y clases. No está pensado para cargas gráficas exigentes. Reseña editorial de demostración.',
    price: 999,
  },
]
