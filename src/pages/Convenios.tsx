import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, Lock, ArrowRight, Landmark, Building2, Shield, Briefcase, HeartHandshake } from 'lucide-react'
import { Drawer } from '../components/Drawer'
import { TextField } from '../components/TextField'
import { Select } from '../components/Select'
import { Switch } from '../components/Switch'
import { RadioOption } from '../components/RadioOption'
import { Badge } from '../components/Badge'
import {
  convenios as todosConvenios,
  tiposConsignado,
  perguntasTriagem,
  type Convenio,
  type TipoConvenio,
  type TipoConsignadoId,
  type Regional,
} from '../data/convenios'

const ICONS: Record<TipoConsignadoId, typeof Landmark> = {
  inss: Landmark,
  publico: Building2,
  militar: Shield,
  privado: Briefcase,
  'bpc-loas': HeartHandshake,
}

const REGIOES: Regional[] = ['Sudeste', 'Nordeste', 'Centro-Oeste', 'Sul', 'Norte']

const emptyForm = {
  id: '',
  nome: '',
  categoria: 'inss' as TipoConsignadoId,
  regional: '' as Regional | '',
  tipo: 'simples' as TipoConvenio,
  status: true,
}

function normalizar(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

export function Convenios() {
  const navigate = useNavigate()
  const [lista, setLista] = useState<Convenio[]>(todosConvenios)
  const [aba, setAba] = useState<'produto' | 'regional'>('produto')
  const [busca, setBusca] = useState('')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)

  const isEditing = form.id !== ''
  const filtrados = busca.trim() ? lista.filter((c) => normalizar(c.nome).includes(normalizar(busca))) : lista

  function abrirNovo() {
    setForm(emptyForm)
    setOpen(true)
  }

  function abrirEdicao(c: Convenio) {
    setForm({ id: c.id, nome: c.nome, categoria: c.categoria, regional: c.regional ?? '', tipo: c.tipo, status: c.status === 'ativo' })
    setOpen(true)
  }

  function salvar() {
    if (!form.nome.trim()) return
    const regional = form.regional === '' ? undefined : form.regional
    if (isEditing) {
      setLista((prev) =>
        prev.map((c) =>
          c.id === form.id
            ? { ...c, nome: form.nome, categoria: form.categoria, regional, tipo: form.tipo, status: form.status ? 'ativo' : 'inativo' }
            : c,
        ),
      )
    } else {
      setLista((prev) => [
        ...prev,
        {
          id: form.nome.toLowerCase().replace(/\s+/g, '-'),
          nome: form.nome,
          categoria: form.categoria,
          regional,
          tipo: form.tipo,
          status: form.status ? 'ativo' : 'inativo',
          entrantes: 0,
        },
      ])
    }
    setOpen(false)
  }

  function Chip({ c, bloqueado }: { c: Convenio; bloqueado: boolean }) {
    return (
      <button
        key={c.id}
        onClick={() => !bloqueado && abrirEdicao(c)}
        disabled={bloqueado}
        className={`rounded-pill px-4 py-2 text-sm font-medium transition-colors ${
          bloqueado
            ? 'cursor-not-allowed bg-background text-text-muted'
            : 'bg-primary-tint text-primary hover:bg-primary hover:text-white'
        }`}
      >
        {c.nome}
      </button>
    )
  }

  const grupoProduto = tiposConsignado
    .map((tipo) => ({ tipo, itens: filtrados.filter((c) => c.categoria === tipo.id) }))
    .filter((g) => g.itens.length > 0)

  const grupoRegional = [
    { nome: 'Nacional', itens: filtrados.filter((c) => !c.regional) },
    ...REGIOES.map((r) => ({ nome: r, itens: filtrados.filter((c) => c.regional === r) })),
  ].filter((g) => g.itens.length > 0)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-lg bg-background p-1">
          <button
            onClick={() => setAba('produto')}
            className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
              aba === 'produto' ? 'bg-surface text-text shadow-sm' : 'text-text-muted hover:text-text'
            }`}
          >
            Produto
          </button>
          <button
            onClick={() => setAba('regional')}
            className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
              aba === 'regional' ? 'bg-surface text-text shadow-sm' : 'text-text-muted hover:text-text'
            }`}
          >
            Regionais
          </button>
        </div>

        <div className="flex flex-1 items-center gap-3 sm:justify-end">
          <div className="relative w-full max-w-xs">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar convênio..."
              className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm text-text outline-none focus:border-primary focus:bg-surface focus:ring-2 focus:ring-primary-tint"
            />
          </div>
          <button
            onClick={abrirNovo}
            className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-white hover:bg-primary-hover"
          >
            <Plus size={16} />
            Novo convênio
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {aba === 'produto' &&
          grupoProduto.map(({ tipo, itens }) => {
            const Icon = ICONS[tipo.id]
            return (
              <div key={tipo.id} className="shadow-card rounded-card border border-border bg-surface p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Icon size={17} className="text-primary" />
                  <p className="text-[15px] font-semibold text-text">{tipo.nome}</p>
                  {!tipo.ativo && (
                    <Badge variant="neutral">
                      <span className="inline-flex items-center gap-1">
                        <Lock size={11} />
                        Configuração pendente
                      </span>
                    </Badge>
                  )}
                </div>
                <p className="mt-1 text-sm text-text-muted">{tipo.descricao}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {itens.map((c) => (
                    <Chip key={c.id} c={c} bloqueado={!tipo.ativo} />
                  ))}
                </div>
              </div>
            )
          })}

        {aba === 'regional' &&
          grupoRegional.map(({ nome, itens }) => (
            <div key={nome} className="shadow-card rounded-card border border-border bg-surface p-6">
              <p className="text-[15px] font-semibold text-text">{nome}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {itens.map((c) => (
                  <Chip key={c.id} c={c} bloqueado={false} />
                ))}
              </div>
            </div>
          ))}

        {filtrados.length === 0 && <p className="text-sm text-text-muted">Nenhum convênio encontrado para "{busca}".</p>}
      </div>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title={isEditing ? form.nome : 'Novo convênio'}
        subtitle={isEditing ? 'Editar convênio' : 'Cadastrar um novo convênio'}
      >
        <div className="flex flex-col gap-5">
          <TextField
            label="Nome do convênio"
            placeholder="Ex: INSS"
            value={form.nome}
            onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
          />

          <Select
            label="Produto"
            value={form.categoria}
            onChange={(e) => setForm((f) => ({ ...f, categoria: e.target.value as TipoConsignadoId }))}
          >
            {tiposConsignado.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nome}
              </option>
            ))}
          </Select>

          <Select
            label="Região"
            value={form.regional}
            onChange={(e) => setForm((f) => ({ ...f, regional: e.target.value as Regional | '' }))}
            hint="Deixe em branco para convênios nacionais (sem região única)."
          >
            <option value="">Nacional / sem região</option>
            {REGIOES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </Select>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-text">Tipo de convênio</span>
            <RadioOption
              name="tipo"
              checked={form.tipo === 'simples'}
              onChange={() => setForm((f) => ({ ...f, tipo: 'simples' }))}
              label="Simples"
              description="Segue direto para o transbordo, sem perguntas extras."
            />
            <RadioOption
              name="tipo"
              checked={form.tipo === 'triagem'}
              onChange={() => setForm((f) => ({ ...f, tipo: 'triagem' }))}
              label="Com triagem"
              description="Passa por perguntas adicionais de elegibilidade antes do transbordo."
            />
          </div>

          {form.tipo === 'triagem' && (
            <div className="rounded-lg bg-background p-3">
              <p className="text-xs font-medium text-text-muted">Perguntas de triagem disponíveis</p>
              <ul className="mt-2 flex flex-col gap-1">
                {perguntasTriagem.map((p) => (
                  <li key={p} className="text-sm text-text">
                    · {p}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate('/configuracoes/convenios/elegibilidade')}
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                Ver critérios de inelegibilidade
                <ArrowRight size={12} />
              </button>
            </div>
          )}

          <Switch checked={form.status} onChange={(v) => setForm((f) => ({ ...f, status: v }))} label={form.status ? 'Ativo' : 'Inativo'} />

          <div className="mt-2 flex justify-end gap-2">
            <button onClick={() => setOpen(false)} className="rounded-lg px-3.5 py-2 text-sm font-medium text-text hover:bg-background">
              Cancelar
            </button>
            <button onClick={salvar} className="rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-white hover:bg-primary-hover">
              Salvar
            </button>
          </div>
        </div>
      </Drawer>
    </div>
  )
}
