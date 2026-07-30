import { useState } from 'react'
import { Plus, Pencil, Search, Trash2, Users } from 'lucide-react'
import { SectionCard } from '../components/SectionCard'
import { DataTable } from '../components/DataTable'
import { Badge } from '../components/Badge'
import { Drawer } from '../components/Drawer'
import { TextField } from '../components/TextField'
import { Checkbox } from '../components/Checkbox'
import { perfis as perfisIniciais, gruposPermissao, type Perfil } from '../data/organizacao'

const emptyForm = { id: '', nome: '', membros: 0, permissoes: [] as string[] }

export function Organizacao() {
  const [perfis, setPerfis] = useState<Perfil[]>(perfisIniciais)
  const [busca, setBusca] = useState('')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)

  const isEditing = form.id !== ''

  const perfisFiltrados = perfis.filter((p) => p.nome.toLowerCase().includes(busca.toLowerCase()))

  function openCreate() {
    setForm(emptyForm)
    setOpen(true)
  }

  function openEdit(p: Perfil) {
    setForm({ id: p.id, nome: p.nome, membros: p.membros, permissoes: p.permissoes })
    setOpen(true)
  }

  function togglePermissao(id: string, checked: boolean) {
    setForm((f) => ({
      ...f,
      permissoes: checked ? [...f.permissoes, id] : f.permissoes.filter((p) => p !== id),
    }))
  }

  function salvar() {
    if (!form.nome.trim()) return
    if (isEditing) {
      setPerfis((prev) =>
        prev.map((p) => (p.id === form.id ? { ...p, nome: form.nome, permissoes: form.permissoes } : p)),
      )
    } else {
      setPerfis((prev) => [
        ...prev,
        { id: form.nome.toLowerCase().replace(/\s+/g, '-'), nome: form.nome, membros: 0, permissoes: form.permissoes },
      ])
    }
    setOpen(false)
  }

  function excluir() {
    setPerfis((prev) => prev.filter((p) => p.id !== form.id))
    setOpen(false)
  }

  const rows = perfisFiltrados.map((p) => ({
    ...p,
    membrosLabel: <Badge variant="primary">{p.membros} {p.membros === 1 ? 'membro' : 'membros'}</Badge>,
    acoes: (
      <button onClick={() => openEdit(p)} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
        <Pencil size={14} />
        Editar
      </button>
    ),
  }))

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text">Organização</h2>
          <p className="text-sm text-text-muted">Perfis de acesso e permissões dos usuários do painel.</p>
        </div>
        <button
          onClick={openCreate}
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-white hover:bg-primary-hover"
        >
          <Plus size={16} />
          Criar perfil
        </button>
      </div>

      <SectionCard>
        <div className="relative mb-4 max-w-sm">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar perfil"
            className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm text-text outline-none focus:border-primary focus:bg-surface focus:ring-2 focus:ring-primary-tint"
          />
        </div>

        <DataTable
          columns={[
            { key: 'nome', label: 'Nome do perfil' },
            { key: 'membrosLabel', label: 'Membros' },
            { key: 'acoes', label: 'Ações' },
          ]}
          rows={rows}
        />
      </SectionCard>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title={isEditing ? form.nome : 'Novo perfil'}
        subtitle={isEditing ? `${form.membros} ${form.membros === 1 ? 'membro no perfil' : 'membros no perfil'}` : 'Cadastrar um novo perfil de acesso'}
      >
        <div className="flex flex-col gap-5">
          {isEditing && (
            <button className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-text hover:border-primary hover:text-primary">
              <Users size={14} />
              Ver membros
            </button>
          )}

          <TextField
            label="Nome do perfil"
            placeholder="Ex: Supervisor"
            value={form.nome}
            onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
          />

          <div className="flex flex-col gap-4">
            <span className="text-sm font-medium text-text">Permissões</span>
            {gruposPermissao.map((grupo) => (
              <div key={grupo.grupo}>
                <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">{grupo.grupo}</p>
                <div className="mt-1 flex flex-col">
                  {grupo.itens.map((item) => (
                    <Checkbox
                      key={item.id}
                      label={item.label}
                      checked={form.permissoes.includes(item.id)}
                      onChange={(checked) => togglePermissao(item.id, checked)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between gap-2">
            {isEditing ? (
              <button
                onClick={excluir}
                className="inline-flex items-center gap-1.5 rounded-lg bg-danger px-3.5 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                <Trash2 size={14} />
                Excluir perfil
              </button>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              <button onClick={() => setOpen(false)} className="rounded-lg px-3.5 py-2 text-sm font-medium text-text hover:bg-background">
                Cancelar
              </button>
              <button onClick={salvar} className="rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-white hover:bg-primary-hover">
                Salvar
              </button>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  )
}
