// Dados extraídos de PRINTS REF/relatorio-quali.png (período 2026-07-01 a 2026-07-31).
// Valores reais do relatório de referência; layout/estilo segue o DS do app, não o do PNG.

export const periodo = { inicio: '2026-07-01', fim: '2026-07-31' }

export const kpis = [
  { label: 'Entrantes', helper: 'Contatos com Start', value: 3260 },
  { label: 'Informou CPF', helper: '80,7% dos entrantes', value: 2630 },
  { label: 'Selecionou convênio', helper: '61,3% dos entrantes', value: 2000 },
  { label: 'Transbordo ao consultor', helper: '29,3% dos entrantes', value: 956 },
  { label: 'Inelegíveis', helper: '10,8% dos entrantes', value: 353 },
  { label: 'Abandonos', helper: '59,8% dos entrantes', value: 1951 },
]

export const funil = [
  { etapa: '1. Entrantes', valor: 3260, detalhe: 'Base de 100%' },
  { etapa: '2. Informou CPF', valor: 2630, detalhe: '80,7% da etapa anterior · 80,7% total' },
  { etapa: '3. Selecionou convênio', valor: 2000, detalhe: '76% da etapa anterior · 61,3% total' },
  { etapa: '4. Direcionou consultor', valor: 956, detalhe: '47,8% da etapa anterior · 29,3% total' },
]

export const desfechos = [
  { name: 'Converteu', value: 956, pct: '29,3%' },
  { name: 'Abandono pós-convênio', value: 706, pct: '21,7%' },
  { name: 'Abandono pós-CPF', value: 631, pct: '19,4%' },
  { name: 'Abandono inicial', value: 614, pct: '18,8%' },
  { name: 'Inelegível', value: 353, pct: '10,8%' },
]

// Curvas independentes (não proporcionais entre si) respeitando o funil
// (entrantes ≥ cpf ≥ convênio ≥ transbordo em cada dia). Transbordo cai no
// fim do período (fila represando apesar do volume crescer) — exemplo real
// de tendência negativa, não um efeito decorativo.
export const evolucaoDiaria = [
  { dia: '07-01', entrantes: 96, cpf: 70, convenio: 50, transbordo: 38, bloqueios: 8, abandonos: 75 },
  { dia: '07-05', entrantes: 60, cpf: 50, convenio: 42, transbordo: 32, bloqueios: 6, abandonos: 68 },
  { dia: '07-09', entrantes: 55, cpf: 46, convenio: 40, transbordo: 30, bloqueios: 5, abandonos: 60 },
  { dia: '07-13', entrantes: 105, cpf: 78, convenio: 60, transbordo: 40, bloqueios: 12, abandonos: 58 },
  { dia: '07-17', entrantes: 110, cpf: 95, convenio: 72, transbordo: 44, bloqueios: 14, abandonos: 52 },
  { dia: '07-21', entrantes: 210, cpf: 155, convenio: 98, transbordo: 50, bloqueios: 25, abandonos: 48 },
  { dia: '07-25', entrantes: 170, cpf: 145, convenio: 90, transbordo: 40, bloqueios: 22, abandonos: 44 },
  { dia: '07-28', entrantes: 256, cpf: 175, convenio: 80, transbordo: 32, bloqueios: 35, abandonos: 40 },
]

export const comparativoRoteador = [
  { roteador: 'CENTRAL 0005', localidade: 'Central', regional: 'Central', entrantes: 2501, cpf: '2.101 · 84%', convenio: '1.603 · 64,1%', transbordo: '805 · 32,2%', bloqueios: '320 · 12,8%', abInicial: '400 · 16%', abPosCpf: '498 · 19,9%', abPosConvenio: '478 · 19,1%' },
  { roteador: 'REGIONAL CENTRO-OESTE', localidade: 'Centro-Oeste', regional: 'Centro-Oeste', entrantes: 120, cpf: '88 · 73,3%', convenio: '84 · 70%', transbordo: '19 · 15,8%', bloqueios: '1 · 0,8%', abInicial: '32 · 26,7%', abPosCpf: '4 · 3,3%', abPosConvenio: '64 · 53,3%' },
  { roteador: 'REGIONAL SALVADOR', localidade: 'Salvador', regional: 'Nordeste', entrantes: 327, cpf: '235 · 71,9%', convenio: '188 · 57,5%', transbordo: '61 · 18,7%', bloqueios: '31 · 9,5%', abInicial: '92 · 28,1%', abPosCpf: '47 · 14,4%', abPosConvenio: '96 · 29,4%' },
  { roteador: 'REGIONAL RECIFE', localidade: 'Recife', regional: 'Nordeste', entrantes: 5, cpf: '3 · 60%', convenio: '3 · 60%', transbordo: '3 · 60%', bloqueios: '0 · 0%', abInicial: '2 · 40%', abPosCpf: '0 · 0%', abPosConvenio: '0 · 0%' },
  { roteador: 'REGIONAL SÃO LUÍS', localidade: 'São Luís', regional: 'Nordeste', entrantes: 90, cpf: '56 · 62,2%', convenio: '14 · 15,6%', transbordo: '9 · 10%', bloqueios: '0 · 0%', abInicial: '34 · 37,8%', abPosCpf: '42 · 46,7%', abPosConvenio: '5 · 5,6%' },
  { roteador: 'REGIONAL SUDESTE', localidade: 'Sudeste', regional: 'Sudeste', entrantes: 202, cpf: '147 · 72,8%', convenio: '108 · 53,5%', transbordo: '44 · 21,8%', bloqueios: '1 · 0,5%', abInicial: '54 · 26,7%', abPosCpf: '40 · 19,8%', abPosConvenio: '63 · 31,2%' },
  { roteador: 'ROTEADOR STANDY', localidade: 'Standy', regional: 'Standy', entrantes: 15, cpf: '0 · 0%', convenio: '0 · 0%', transbordo: '15 · 100%', bloqueios: '0 · 0%', abInicial: '0 · 0%', abPosCpf: '0 · 0%', abPosConvenio: '0 · 0%' },
]

export const maiorPerdaEvidencia = {
  destaque: 'Evidência convênio → transbordo — 1.044 (52,2% da evidência anterior)',
  etapas: [
    { etapa: 'Start → evidência CPF', baseAnterior: 3260, evidenciaSeguinte: 2630, perda: 630, taxa: '19,3%' },
    { etapa: 'Evidência CPF → convênio', baseAnterior: 2630, evidenciaSeguinte: 2000, perda: 630, taxa: '24%' },
    { etapa: 'Evidência convênio → transbordo', baseAnterior: 2000, evidenciaSeguinte: 956, perda: 1044, taxa: '52,2%' },
  ],
}

export const tiposMotivosAbandono = [
  { tipo: 'Abandono inicial', motivo: 'Não informou CPF', jornadas: 614, taxa: '18,8%' },
  { tipo: 'Abandono pós-CPF', motivo: 'Informou CPF; não selecionou/qualificou convênio', jornadas: 631, taxa: '19,4%' },
  { tipo: 'Abandono pós-convênio', motivo: 'Selecionou convênio; não chegou ao consultor', jornadas: 706, taxa: '21,7%' },
]

export const porLocalidade = [
  { local: 'Central', entrantes: 2501, inicial: '400 · 16%', posCpf: '498 · 19,9%', posConvenio: '478 · 19,1%', totalAbandonos: '1.376 · 55%' },
  { local: 'Salvador', entrantes: 327, inicial: '92 · 28,1%', posCpf: '47 · 14,4%', posConvenio: '96 · 29,4%', totalAbandonos: '235 · 71,9%' },
  { local: 'Sudeste', entrantes: 202, inicial: '54 · 26,7%', posCpf: '40 · 19,8%', posConvenio: '63 · 31,2%', totalAbandonos: '157 · 77,7%' },
  { local: 'Centro-Oeste', entrantes: 120, inicial: '32 · 26,7%', posCpf: '4 · 3,3%', posConvenio: '64 · 53,3%', totalAbandonos: '100 · 83,3%' },
  { local: 'São Luís', entrantes: 90, inicial: '34 · 37,8%', posCpf: '42 · 46,7%', posConvenio: '5 · 5,6%', totalAbandonos: '81 · 90%' },
  { local: 'Standy', entrantes: 15, inicial: '0 · 0%', posCpf: '0 · 0%', posConvenio: '0 · 0%', totalAbandonos: '0 · 0%' },
  { local: 'Recife', entrantes: 5, inicial: '2 · 40%', posCpf: '0 · 0%', posConvenio: '0 · 0%', totalAbandonos: '2 · 40%' },
]

export const porRegional = [
  { regional: 'Central', entrantes: 2501, inicial: '400 · 16%', posCpf: '498 · 19,9%', posConvenio: '478 · 19,1%', totalAbandonos: '1.376 · 55%' },
  { regional: 'Nordeste', entrantes: 422, inicial: '128 · 30,3%', posCpf: '89 · 21,1%', posConvenio: '101 · 23,9%', totalAbandonos: '318 · 75,4%' },
  { regional: 'Sudeste', entrantes: 202, inicial: '54 · 26,7%', posCpf: '40 · 19,8%', posConvenio: '63 · 31,2%', totalAbandonos: '157 · 77,7%' },
  { regional: 'Centro-Oeste', entrantes: 120, inicial: '32 · 26,7%', posCpf: '4 · 3,3%', posConvenio: '64 · 53,3%', totalAbandonos: '100 · 83,3%' },
  { regional: 'Standy', entrantes: 15, inicial: '0 · 0%', posCpf: '0 · 0%', posConvenio: '0 · 0%', totalAbandonos: '0 · 0%' },
]

export const entrypointAbandonos = [
  { grupo: 'Não informado', entrantes: 2027, inicial: '422 · 20,8%', posCpf: '532 · 26,2%', posConvenio: '591 · 29,2%' },
  { grupo: 'Outro', entrantes: 1233, inicial: '192 · 15,6%', posCpf: '99 · 8%', posConvenio: '115 · 9,3%' },
]

export const origemAbandonos = [
  { grupo: 'Não informado', entrantes: 2027, inicial: '422 · 20,8%', posCpf: '532 · 26,2%', posConvenio: '591 · 29,2%' },
  { grupo: 'Outro', entrantes: 1233, inicial: '192 · 15,6%', posCpf: '99 · 8%', posConvenio: '115 · 9,3%' },
]

export const convenios = [
  { nome: 'Forças Armadas', entrantes: 1051, transbordo: '369 · 35,1%', bloqueios: '320 · 30,4%' },
  { nome: 'Não informado', entrantes: 969, transbordo: '15 · 1,5%', bloqueios: '0 · 0%' },
  { nome: 'SIAPE', entrantes: 352, transbordo: '294 · 83,5%', bloqueios: '0 · 0%' },
  { nome: 'FGTS', entrantes: 264, transbordo: '4 · 1,5%', bloqueios: '0 · 0%' },
  { nome: 'Outro', entrantes: 232, transbordo: '55 · 23,7%', bloqueios: '0 · 0%' },
  { nome: 'INSS', entrantes: 147, transbordo: '143 · 97,3%', bloqueios: '0 · 0%' },
  { nome: 'Prefeitura Salvador', entrantes: 136, transbordo: '42 · 30,9%', bloqueios: '30 · 22,1%' },
  { nome: 'Prefeitura SP', entrantes: 89, transbordo: '20 · 22,5%', bloqueios: '2 · 2,2%' },
  { nome: 'Governo BA', entrantes: 15, transbordo: '10 · 66,7%', bloqueios: '0 · 0%' },
  { nome: 'Governo RJ', entrantes: 5, transbordo: '4 · 80%', bloqueios: '1 · 20%' },
]

export const convenioSimplesTriagem = [
  { tipo: 'Triagem', entrantes: 1296, transbordo: '445 · 34,3%', bloqueios: '353 · 27,2%' },
  { tipo: 'Não informado', entrantes: 1201, transbordo: '70 · 5,8%', bloqueios: '0 · 0%' },
  { tipo: 'Simples', entrantes: 763, transbordo: '441 · 57,8%', bloqueios: '0 · 0%' },
]

export const eficienciaConvenio = [
  { convenio: 'FGTS', estado: 'Com dados', entrantes: 264, cpf: 264, convenioN: 264, transbordo: 4, bloqueios: 0, transbordoEntrantes: '1,5%', cpfConvenio: '100%', convenioTransbordo: '1,5%' },
  { convenio: 'Forças Armadas', estado: 'Com dados', entrantes: 1051, cpf: 886, convenioN: 812, transbordo: 369, bloqueios: 320, transbordoEntrantes: '35,1%', cpfConvenio: '91,6%', convenioTransbordo: '45,4%' },
  { convenio: 'Governo BA', estado: 'Com dados', entrantes: 15, cpf: 15, convenioN: 15, transbordo: 10, bloqueios: 0, transbordoEntrantes: '66,7%', cpfConvenio: '100%', convenioTransbordo: '66,7%' },
  { convenio: 'Governo RJ', estado: 'Com dados', entrantes: 5, cpf: 5, convenioN: 5, transbordo: 4, bloqueios: 1, transbordoEntrantes: '80%', cpfConvenio: '100%', convenioTransbordo: '80%' },
  { convenio: 'INSS', estado: 'Com dados', entrantes: 147, cpf: 146, convenioN: 146, transbordo: 143, bloqueios: 0, transbordoEntrantes: '97,3%', cpfConvenio: '100%', convenioTransbordo: '97,9%' },
  { convenio: 'Prefeitura SP', estado: 'Com dados', entrantes: 89, cpf: 89, convenioN: 89, transbordo: 20, bloqueios: 2, transbordoEntrantes: '22,5%', cpfConvenio: '100%', convenioTransbordo: '22,5%' },
  { convenio: 'Prefeitura Salvador', estado: 'Com dados', entrantes: 136, cpf: 136, convenioN: 136, transbordo: 42, bloqueios: 30, transbordoEntrantes: '30,9%', cpfConvenio: '100%', convenioTransbordo: '30,9%' },
  { convenio: 'Privado', estado: 'Sem dados', entrantes: 0, cpf: 0, convenioN: 0, transbordo: 0, bloqueios: 0, transbordoEntrantes: '—', cpfConvenio: '—', convenioTransbordo: '—' },
  { convenio: 'SIAPE', estado: 'Com dados', entrantes: 352, cpf: 326, convenioN: 301, transbordo: 294, bloqueios: 0, transbordoEntrantes: '83,5%', cpfConvenio: '92,3%', convenioTransbordo: '97,7%' },
]

export const maiorQuebraConvenio = [
  { convenio: 'FGTS', perda: 260 },
  { convenio: 'Forças Armadas', perda: 443 },
  { convenio: 'Governo BA', perda: 5 },
  { convenio: 'Governo RJ', perda: 1 },
  { convenio: 'INSS', perda: 3 },
  { convenio: 'Prefeitura SP', perda: 69 },
  { convenio: 'Prefeitura Salvador', perda: 94 },
  { convenio: 'Privado', perda: 0 },
  { convenio: 'SIAPE', perda: 26 },
]

export const funilTriagem = [
  { convenio: 'Forças Armadas', entrantes: 1051, cpf: '886 · 84,3%', convenioPct: '812 · 77,3%', transbordo: '369 · 35,1%', bloqueios: '320 · 30,4%', abandonos: '362 · 34,4%' },
  { convenio: 'Governo BA', entrantes: 15, cpf: '15 · 100%', convenioPct: '15 · 100%', transbordo: '10 · 66,7%', bloqueios: '0 · 0%', abandonos: '5 · 33,3%' },
  { convenio: 'Governo RJ', entrantes: 5, cpf: '5 · 100%', convenioPct: '5 · 100%', transbordo: '4 · 80%', bloqueios: '1 · 20%', abandonos: '0 · 0%' },
  { convenio: 'Prefeitura SP', entrantes: 89, cpf: '89 · 100%', convenioPct: '89 · 100%', transbordo: '20 · 22,5%', bloqueios: '2 · 2,2%', abandonos: '67 · 75,3%' },
  { convenio: 'Prefeitura Salvador', entrantes: 136, cpf: '136 · 100%', convenioPct: '136 · 100%', transbordo: '42 · 30,9%', bloqueios: '30 · 22,1%', abandonos: '64 · 47,1%' },
]

export const ultimaEtapaTriagem = [
  { etapa: 'Outra etapa', jornadas: 1856, transbordo: '889 · 47,9%', bloqueio: '313 · 16,9%' },
  { etapa: 'Não informado', jornadas: 1316, transbordo: '28 · 2,1%', bloqueio: '0 · 0%' },
  { etapa: 'Situação militar', jornadas: 31, transbordo: '10 · 32,3%', bloqueio: '21 · 67,7%' },
  { etapa: 'Idade', jornadas: 23, transbordo: '18 · 78,3%', bloqueio: '4 · 17,4%' },
  { etapa: 'Tipo de benefício', jornadas: 14, transbordo: '6 · 42,9%', bloqueio: '8 · 57,1%' },
  { etapa: 'Tipo de vínculo', jornadas: 13, transbordo: '1 · 7,7%', bloqueio: '4 · 30,8%' },
  { etapa: 'Estabilidade', jornadas: 6, transbordo: '3 · 50%', bloqueio: '3 · 50%' },
  { etapa: 'Inelegibilidade', jornadas: 1, transbordo: '1 · 100%', bloqueio: '0 · 0%' },
]

export const bloqueiosMotivos = [
  { motivo: 'bloqueio_reg_militar_temporario', jornadas: 200, pct: '6,1%' },
  { motivo: 'bloqueio_reg_pensionista_outro', jornadas: 143, pct: '4,4%' },
  { motivo: 'bloqueio_reg_idade_77_ou_mais', jornadas: 60, pct: '1,8%' },
  { motivo: 'bloqueio_reg_vinculo_invalido', jornadas: 40, pct: '1,2%' },
  { motivo: 'bloqueio_reg_militar_carreira_sem_estabilidade', jornadas: 24, pct: '0,7%' },
  { motivo: 'inelegivel_outro', jornadas: 1, pct: '0%' },
]

export const sinaisAcompanhar = [
  { label: 'Sem entrypoint', value: 2027 },
  { label: 'CPF sem convênio', value: 631 },
  { label: 'Convênio sem transbordo', value: 1059 },
]
