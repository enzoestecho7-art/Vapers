export const whatsappNumber = "5491170188171";

export type FlavorCategory = "Fresh" | "Candy" | "Frutales" | "Shisha";

export const product = {
  name: "JNR Shisha 30K",
  descriptor: "Hookah Box · Dual Core Technology",
  zone: "CABA / GBA",
  minimumOrder: "5 unidades",
  payment: "Transferencia / efectivo",
  delivery: "Entrega coordinada",
  specs: [
    { value: "30K", label: "puffs modo regular" },
    { value: "15K", label: "puffs modo boost" },
    { value: "1000 mAh", label: "bateria recargable" },
    { value: "20 ml", label: "capacidad e-liquid" }
  ],
  features: [
    {
      title: "Dual Mesh Coil",
      copy: "Vapor masivo y sabor de alta intensidad en cada calada."
    },
    {
      title: "HD Smart Display",
      copy: "Bateria y liquido visibles en tiempo real."
    },
    {
      title: "Modo Shisha DTL",
      copy: "Directo a pulmon con boost activable para mayor cuerpo."
    },
    {
      title: "Airflow ajustable",
      copy: "Control de flujo de aire para adaptar la experiencia."
    }
  ],
  flavors: [
    {
      name: "Blueberry Ice",
      slug: "blueberry-ice",
      category: "Fresh" as FlavorCategory,
      profile: "Arandano dulce con golpe frio. Fresco, simple y de rotacion facil.",
      image: "/product/flavors/blueberry-ice.jpg",
      accent: "#75b7ff"
    },
    {
      name: "Blueberry Mint",
      slug: "blueberry-mint",
      category: "Shisha" as FlavorCategory,
      profile: "Arandano con menta. Frutal, fresco y con perfil lounge.",
      image: "/product/flavors/blueberry-mint.jpg",
      accent: "#62c7ff"
    },
    {
      name: "Cherry Watermelon Freeze",
      slug: "cherry-watermelon-freeze",
      category: "Fresh" as FlavorCategory,
      profile: "Cereza y sandia con final helado. Dulce, jugoso y frio.",
      image: "/product/flavors/cherry-watermelon-freeze.jpg",
      accent: "#ff6257"
    },
    {
      name: "Mixed Berry Ice",
      slug: "mixed-berry-ice",
      category: "Fresh" as FlavorCategory,
      profile: "Mix de frutos rojos con frescor intenso. Dulce y muy aromatico.",
      image: "/product/flavors/mixed-berry-ice.jpg",
      accent: "#8e73ff"
    },
    {
      name: "Strawberry Grape",
      slug: "strawberry-grape",
      category: "Frutales" as FlavorCategory,
      profile: "Frutilla y uva. Redondo, dulce y bien comercial.",
      image: "/product/flavors/strawberry-grape.jpg",
      accent: "#b35cff"
    },
    {
      name: "Strawberry Ice",
      slug: "strawberry-ice",
      category: "Fresh" as FlavorCategory,
      profile: "Frutilla dulce con hielo. Limpio, fresco y reconocible.",
      image: "/product/flavors/strawberry-ice.jpg",
      accent: "#ff8fb8"
    },
    {
      name: "Strawberry Kiwi",
      slug: "strawberry-kiwi",
      category: "Frutales" as FlavorCategory,
      profile: "Frutilla dulce con kiwi acido. Balance frutal y tropical.",
      image: "/product/flavors/strawberry-kiwi.jpg",
      accent: "#54d6a3"
    },
    {
      name: "Strawberry Raspberry Candy",
      slug: "strawberry-raspberry-candy",
      category: "Candy" as FlavorCategory,
      profile: "Frutilla y frambuesa tipo candy. Dulce, llamativo y goloso.",
      image: "/product/flavors/strawberry-raspberry-candy.jpg",
      accent: "#ff4f91"
    },
    {
      name: "Watermelon Ice",
      slug: "watermelon-ice",
      category: "Fresh" as FlavorCategory,
      profile: "Sandia fresca con hielo. Ligero, jugoso y facil de vender.",
      image: "/product/flavors/watermelon-ice.jpg",
      accent: "#45d8e8"
    },
    {
      name: "Juicy Peaches",
      slug: "juicy-peaches",
      category: "Frutales" as FlavorCategory,
      profile: "Durazno jugoso, dulce y suave. Perfil smooth sin tanto frio.",
      image: "/product/flavors/juicy-peaches.jpg",
      accent: "#ff9b42"
    },
    {
      name: "Love 66",
      slug: "love-66",
      category: "Shisha" as FlavorCategory,
      profile: "Pasion fruit, sandia, melon y menta. Clasico shisha tropical.",
      image: "/product/flavors/love-66.jpg",
      accent: "#f15dff"
    },
    {
      name: "Watermelon Strawberry Bubblegum",
      slug: "watermelon-strawberry-bubblegum",
      category: "Candy" as FlavorCategory,
      profile: "Sandia, frutilla y chicle. Candy-frutal dulce y expresivo.",
      image: "/product/flavors/watermelon-strawberry-bubblegum.jpg",
      accent: "#4dffb4"
    },
    {
      name: "Double Apple",
      slug: "double-apple",
      category: "Shisha" as FlavorCategory,
      profile: "Manzana doble con nota de anis. Tradicional, intenso y adulto.",
      image: "/product/flavors/double-apple.jpg",
      accent: "#d3f56b"
    },
    {
      name: "Double Melon Mint",
      slug: "double-melon-mint",
      category: "Shisha" as FlavorCategory,
      profile: "Doble melon con menta. Dulce, fresco y de estilo lounge.",
      image: "/product/flavors/double-melon-mint.jpg",
      accent: "#64f08c"
    },
    {
      name: "Lady Killa",
      slug: "lady-killa",
      category: "Shisha" as FlavorCategory,
      profile: "Berries, melon, mango y menta. Tropical, fresco y complejo.",
      image: "/product/flavors/lady-killa.jpg",
      accent: "#ffce4f"
    }
  ]
};

export function whatsappHref(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const mainWhatsappMessage =
  "Hola, quiero consultar stock y precio mayorista de JNR Shisha 30K. Me interesa armar una caja surtida.";

export function flavorWhatsappMessage(flavor: string) {
  return `Hola, quiero consultar disponibilidad y precio de JNR Shisha 30K sabor ${flavor}.`;
}

export function selectedFlavorsWhatsappMessage(flavors: string[]) {
  if (flavors.length === 0) {
    return "Hola, quiero consultar precio mayorista de JNR Shisha 30K. Me interesa armar una caja surtida con sabores de mayor rotacion.";
  }

  return `Hola, quiero consultar precio mayorista de JNR Shisha 30K.
Me interesan estos sabores:
${flavors.map((flavor) => `- ${flavor}`).join("\n")}

Tambien quiero saber disponibilidad para armar caja surtida.`;
}
