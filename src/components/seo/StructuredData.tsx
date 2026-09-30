import { mapsLink, siteConfig, whatsappLink } from "@/config/site";
import { faqs } from "@/data/faq";

const SCHEMA_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/**
 * Dados estruturados (JSON-LD) para o Google entender o negócio:
 * - Restaurant: endereço, coordenadas, telefone, horários, preço, logo, foto, pedido pelo WhatsApp;
 * - WebSite: nome do site (ajuda o Google a exibir "Gordinho Lanches" no resultado);
 * - FAQPage: as perguntas frequentes da página.
 * Tudo vem do siteConfig/data — nada de avaliações ou notas inventadas.
 */
export function StructuredData() {
  const { address, contact, social, seo } = siteConfig;
  const base = siteConfig.url.replace(/\/$/, "");
  const restaurantId = `${base}/#restaurante`;

  const graph = [
    {
      "@type": "Restaurant",
      "@id": restaurantId,
      name: siteConfig.name,
      alternateName: ["Gordinhos Lanches", "Gordinho Hamburgueria"],
      description: siteConfig.description,
      url: `${base}/`,
      logo: `${base}/icon.png`,
      image: `${base}/opengraph-image.jpg`,
      telephone: `+${contact.whatsapp}`,
      priceRange: seo.priceRange,
      servesCuisine: ["Lanches", "Hambúrguer", "Cachorro-quente", "Pizza"],
      ...(siteConfig.foundedYear && { foundingDate: String(siteConfig.foundedYear) }),
      address: {
        "@type": "PostalAddress",
        streetAddress: `${address.street} — ${address.complement}`,
        addressLocality: address.city,
        addressRegion: address.state,
        postalCode: address.zip,
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: address.geo.latitude,
        longitude: address.geo.longitude,
      },
      hasMap: mapsLink(),
      // Horários que passam da meia-noite: "closes" menor que "opens" = madrugada do dia seguinte
      openingHoursSpecification: siteConfig.hours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days.map((d) => `https://schema.org/${SCHEMA_DAYS[d]}`),
        opens: h.opens,
        closes: h.closes,
      })),
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Espaço kids / playground", value: true },
        { "@type": "LocationFeatureSpecification", name: "Estacionamento", value: true },
        { "@type": "LocationFeatureSpecification", name: "Delivery", value: true },
      ],
      potentialAction: {
        "@type": "OrderAction",
        target: whatsappLink(),
        deliveryMethod: "http://purl.org/goodrelations/v1#DeliveryModeOwnFleet",
      },
      sameAs: [social.instagram, social.facebook, siteConfig.delivery.ifood].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${base}/#site`,
      url: `${base}/`,
      name: siteConfig.name,
      inLanguage: "pt-BR",
      publisher: { "@id": restaurantId },
    },
    {
      "@type": "FAQPage",
      "@id": `${base}/#perguntas`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      // JSON gerado a partir de dados estáticos do próprio site
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
