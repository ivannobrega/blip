import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Plus, Pencil } from 'lucide-react'
import { SectionCard } from '../components/SectionCard'
import { DataTable } from '../components/DataTable'
import { Badge } from '../components/Badge'
import { Drawer } from '../components/Drawer'
import { TextField } from '../components/TextField'
import { Switch } from '../components/Switch'
import { RadioOption } from '../components/RadioOption'
import {
  convenios as todosConvenios,
  tiposConsignado,
  perguntasTriagem,
  type Convenio,
  type TipoConvenio,
  type TipoConsignadoId,
} from '../data/convenios'

const emptyForm = { id: '', nome: '', tipo: 'simples' as TipoConvenio, status: true }

export function Convenios() {
  const { tipo: tipoId } = useParams<{ tipo: TipoConsignadoId }>()
  const tipoConsignado = tiposConsignado.find((t) => t.id === tipoId)

  const [convenios, setConvenios] = useState<Convenio[]>(todosConvenios.filter((c) => c.categoria === tipoId))
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)

  const isEditing = form.id !== ''

  function openCreate() {
    setForm(emptyForm)
    setOpen(true)
  }

  function openEdit(c: Convenio) {
    setForm({ id: c.id, nome: c.nome, tipo: c.tipo, status: c.status === 'ativo' })
    setOpen(true)
  }

  function salvar() {
    if (!form.nome.trim() || !tipoId) return
    if (isEditing) {
      setConvenios((prev) =>
        prev.map((c) => (c.id === form.id ? { ...c, nome: form.nome, tipo: form.tipo, status: form.status ? 'ativo' : 'inativo' } : c)),
      )
    } else {
      setConvenios((prev) => [
        ...prev,
        {
          id: form.nome.toLowerCase().replace(/\s+/g, '-'),
          nome: form.nome,
          categoria: tipoId,
          tipo: form.tipo,
          status: form.status ? 'ativo' : 'inativo',
          entrantes: 0,
        },
      ])
    }
    setOpen(false)
  }

  const rows = convenios.map((c) => ({
    ...c,
    tipoLabel: <Badge variant={c.tipo === 'triagem' ? 'primary' : 'neutral'}>{c.tipo === 'triagem' ? 'Com triagem' : 'Simples'}</Badge>,
    statusLabel: <Badge variant={c.status === 'ativo' ? 'primary' : 'neutral'}>{c.status === 'ativo' ? 'Ativo' : 'Inativo'}</Badge>,
    entrantesLabel: c.entrantes.toLocaleString('pt-BR'),
    acoes: (
      <button
        onClick={() => openEdit(c)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        <Pencil size={14} />
        Editar
      </button>
    ),
  }))

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-end">
        <button
          onClick={openCreate}
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-white hover:bg-primary-hover"
        >
          <Plus size={16} />
          Novo convênio
        </button>
      </div>

      <SectionCard>
        <DataTable
          columns={[
            { key: 'nome', label: 'Nome' },
            { key: 'tipoLabel', label: 'Tipo' },
            { key: 'statusLabel', label: 'Status' },
            { key: 'entrantesLabel', label: 'Entrantes (30d)' },
            { key: 'acoes', label: '' },
          ]}
          rows={rows}
        />
      </SectionCard>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title={isEditing ? 'Editar convênio' : 'Novo convênio'}
        subtitle={isEditing ? form.nome : `Cadastrar um novo convênio em ${tipoConsignado?.nome}`}
      >
        <div className="flex flex-col gap-5">
          <TextField
            label="Nome do convênio"
            placeholder="Ex: INSS"
            value={form.nome}
            onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
          />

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
              <p className="mt-2 text-xs text-text-muted">
                Condições de bloqueio e regras específicas são definidas em Critérios de elegibilidade.
              </p>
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
