// Campanhas comerciais ativas. Para encerrar uma campanha, mude `ativa` para false.
export interface Campanha {
  ativa: boolean;
  slug: string; // empreendimento
  selo: string;
  titulo: string;
  subtitulo: string;
  arte: string;
  selos: { src: string; alt: string }[];
  condicoes: { rotulo: string; valor: string }[];
  programas: string[];
  ctaTexto: string;
  ctaLink: string;
  observacao: string;
}

export const campanhas: Campanha[] = [
  {
    ativa: true,
    slug: 'esplanada-jau',
    selo: 'Virada de Chave',
    titulo: 'Condições especiais',
    subtitulo: 'de fim de ano',
    arte: '/projects/esplanada_virada_de_chave.webp',
    selos: [
      { src: '/selos/virada-de-chave.webp', alt: 'Virada de Chave – Condições especiais de fim de ano' },
      { src: '/selos/minha-casa-minha-vida.webp', alt: 'Minha Casa Minha Vida Premium' },
      { src: '/selos/casa-paulista.webp', alt: 'Casa Paulista' }
    ],
    condicoes: [
      { rotulo: 'Descontos de até', valor: 'R$ 31.580,00*' },
      { rotulo: 'Parcelas a partir de', valor: 'R$ 985,63*' },
      { rotulo: 'Sinal a partir de', valor: 'R$ 2.000,00*' },
      { rotulo: 'Saldo da entrada em até', valor: '120 meses' },
      { rotulo: 'Use seu', valor: 'FGTS' }
    ],
    programas: ['Minha Casa Minha Vida Premium', 'Casa Paulista'],
    ctaTexto: 'Faça sua simulação',
    ctaLink:
      'https://api.whatsapp.com/send?phone=551934442247&text=' +
      encodeURIComponent('Olá! Vi a campanha Virada de Chave no site da R2M e quero fazer uma simulação do Esplanada Jaú.'),
    observacao:
      '*Desconto máximo de R$ 31.580,00 válido para pagamento do pró-soluto à vista ou em até 12 meses na unidade Suíte Garden. Parcela de R$ 985,63 para 2 Dorms. Sujeito à aprovação de crédito e à disponibilidade. Consulte condições.'
  }
];

export const campanhaDo = (slug?: string) =>
  campanhas.find((c) => c.ativa && c.slug === slug);
