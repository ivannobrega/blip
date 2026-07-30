import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Plus, Pencil } from 'lucide-react'
import { SectionCard } from '../components/SectionCard'
import { DataTable } from '../components/DataTable'
import { Badge } from '../components/Badge'
import { Drawer } from '../components/Drawer'
import { TextField } from '../components/TextField'
import { Select } from '../components/Select'
import { Switch } from '../components/Switch'
import { convenios, type TipoConsignadoId } from '../data/convenios'
import { regras as regrasIniciais, perguntasTriagem, type RegraElegibilidade } from '../data/elegibilidade'

const emptyForm = { id: '', pergunta: perguntasTriagem[0], condicao: '', motivo: '', ativa: true }

export function CriteriosElegibilidade() {
  const { tipo: tipoId } = useParams<{ tipo: TipoConsignadoId }>()
  const conveniosDoTipo = convenios.filter((c) => c.categoria === tipoId)
  const conveniosComTriagem = conveniosDoTipo.filter((c) => c.tipo === 'triagem').map((c) => c.nome)

  const [regras, setRegras] = useState<RegraElegibilidade[]>(regrasIniciais)
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)

  const isEditing = form.id !== ''

  function openCreate() {
    setForm(emptyForm)
    setOpen(true)
  }

  function openEdit(r: RegraElegibilidade) {
    setForm({ id: r.id, pergunta: r.pergunta, condicao: r.condicao, motivo: r.motivo, ativa: r.ativa })
    setOpen(true)
  }

  function salvar() {
    if (!form.condicao.trim() || !form.motivo.trim()) return
    if (isEditing) {
      setRegras((prev) =>
        prev.map((r) => (r.id === form.id ? { ...r, pergunta: form.pergunta, condicao: form.condicao, motivo: form.motivo, ativa: form.ativa } : r)),
      )
    } else {
      setRegras((prev) => [
        ...prev,
        { id: form.motivo, pergunta: form.pergunta, condicao: form.condicao, motivo: form.motivo, jornadas: 0, taxa: '—', ativa: form.ativa },
      ])
    }
    setOpen(false)
  }

  const rows = regras.map((r) => ({
    ...r,
    motivoLabel: <code className="text-xs text-text-muted">{r.motivo}</code>,
    jornadasLabel: r.jornadas.toLocaleString('pt-BR'),
    statusLabel: <Badge variant={r.ativa ? 'primary' : 'neutral'}>{r.ativa ? 'Ativa' : 'Inativa'}</Badge>,
    acoes: (
      <button onClick={() => openEdit(r)} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
        <Pencil size={14} />
        Editar
      </button>
    ),
  }))

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-text-muted">
          {conveniosComTriagem.length > 0
            ? `Regras de bloqueio aplicadas na triagem de: ${conveniosComTriagem.join(', ')}.`
            : 'Nenhum convênio deste tipo passa por triagem no momento — estas regras ficam em espera.'}
        </p>
        <button
          onClick={openCreate}
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-white hover:bg-primary-hover"
        >
          <Plus size={16} />
          Novo critério
        </button>
      </div>

      <SectionCard>
        <DataTable
          columns={[
            { key: 'pergunta', label: 'Pergunta' },
            { key: 'condicao', label: 'Condição de bloqueio' },
            { key: 'motivoLabel', label: 'Motivo' },
            { key: 'jornadasLabel', label: 'Jornadas (30d)' },
            { key: 'taxa', label: 'Taxa sobre entrantes' },
            { key: 'statusLabel', label: 'Status' },
            { key: 'acoes', label: '' },
          ]}
          rows={rows}
        />
      </SectionCard>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title={isEditing ? 'Editar critério' : 'Novo critério'}
        subtitle={isEditing ? form.pergunta : 'Cadastrar uma nova regra de bloqueio'}
      >
        <div className="flex flex-col gap-5">
          <Select
            label="Pergunta de triagem"
            value={form.pergunta}
            onChange={(e) => setForm((f) => ({ ...f, pergunta: e.target.value }))}
          >
            {perguntasTriagem.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
            <option value="Outro">Outro</option>
          </Select>

          <TextField
            label="Condição de bloqueio"
            placeholder="Ex: Idade ≥ 77 anos"
            value={form.condicao}
            onChange={(e) => setForm((f) => ({ ...f, condicao: e.target.value }))}
            hint="Descrição legível da regra, exibida na tabela."
          />

          <TextField
            label="Motivo (código)"
            placeholder="Ex: bloqueio_reg_idade_77_ou_mais"
            value={form.motivo}
            onChange={(e) => setForm((f) => ({ ...f, motivo: e.target.value }))}
            hint="Identificador usado nos relatórios e logs."
          />

          <Switch checked={form.ativa} onChange={(v) => setForm((f) => ({ ...f, ativa: v }))} label={form.ativa ? 'Ativa' : 'Inativa'} />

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
