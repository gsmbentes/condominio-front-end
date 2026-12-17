import { Component, inject, Input } from '@angular/core';
import {
  Assembleia as Reuniao,
  ComprovanteProjeto,
  CondominioStore,
  ProjetoCondominio
} from '../condominio.store';

@Component({
  selector: 'app-assembleia',
  templateUrl: './assembleia.html',
  styleUrl: './assembleia.css',
})
export class Assembleia {
  @Input() perfil = 'morador';
  @Input() usuarioLogado = '';
  @Input() secao: 'votacoes' | 'analise' = 'votacoes';

  private readonly store = inject(CondominioStore);

  mensagemErroAssembleia = '';
  mensagemSucessoAssembleia = '';

  mensagemErroProjeto = '';
  mensagemSucessoProjeto = '';

  assembleiaParaExcluir: Reuniao | null = null;
  denunciaAbertaId: number | null = null;

  readonly abasProjeto: Record<number, 'resumo' | 'comprovantes'> = {};

  assembleias(): Reuniao[] {
    return this.store.assembleias;
  }

  projetos(): ProjetoCondominio[] {
    return this.store.projetos;
  }

  projetosEmAnalise(): ProjetoCondominio[] {
    return this.store.projetos.filter(
      (projeto) => projeto.status === 'em_analise'
    );
  }

  projetosAprovados(): ProjetoCondominio[] {
    return this.store.projetos.filter(
      (projeto) => projeto.status === 'aprovado'
    );
  }

  votosFavor(projeto: ProjetoCondominio): number {
    return projeto.votos.filter((voto) => voto.voto === 'favor').length;
  }

  votosContra(projeto: ProjetoCondominio): number {
    return projeto.votos.filter((voto) => voto.voto === 'contra').length;
  }

  jaVotou(projeto: ProjetoCondominio): boolean {
    return projeto.votos.some(
      (voto) => voto.morador === this.usuarioLogado
    );
  }

  denunciasPendentes() {
    return this.store.denunciasProjetos.filter(
      (denuncia) => denuncia.status === 'pendente'
    );
  }

  jaDenunciou(projeto: ProjetoCondominio): boolean {
    return this.store.denunciasProjetos.some(
      (denuncia) =>
        denuncia.projetoId === projeto.id &&
        denuncia.morador === this.usuarioLogado
    );
  }

  formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  }

  enviarProjeto(
    tituloInput: HTMLInputElement,
    descricaoInput: HTMLTextAreaElement,
    precoInput: HTMLInputElement
  ): void {
    if (this.perfil !== 'morador' && this.perfil !== 'sindico') return;

    const titulo = tituloInput.value;
    const descricao = descricaoInput.value;
    const mediaPreco = Number(precoInput.value);

    if (
      !titulo.trim() ||
      !descricao.trim() ||
      !Number.isFinite(mediaPreco) ||
      mediaPreco <= 0
    ) {
      this.mensagemErroProjeto = 'Informe o nome, a descrição e uma média de preço válida.';
      this.mensagemSucessoProjeto = '';
      return;
    }

    this.store.enviarProjeto(
      titulo.trim(),
      descricao.trim(),
      mediaPreco,
      this.usuarioLogado
    );

    tituloInput.value = '';
    descricaoInput.value = '';
    precoInput.value = '';

    this.mensagemErroProjeto = '';
    this.mensagemSucessoProjeto = this.perfil === 'sindico'
      ? 'Projeto adicionado à votação.'
      : 'Projeto enviado para análise do síndico.';
  }

  votar(projeto: ProjetoCondominio, voto: 'favor' | 'contra'): void {
    if (this.perfil !== 'morador') return;
    this.store.votarProjeto(projeto.id, this.usuarioLogado, voto);
  }

  abrirDenuncia(projeto: ProjetoCondominio): void {
    if (
      this.perfil !== 'morador' ||
      projeto.enviadoPor === this.usuarioLogado ||
      this.jaDenunciou(projeto)
    ) return;

    this.denunciaAbertaId = this.denunciaAbertaId === projeto.id
      ? null
      : projeto.id;
  }

  denunciar(
    projeto: ProjetoCondominio,
    motivoInput: HTMLTextAreaElement
  ): void {
    if (this.perfil !== 'morador') return;

    const motivo = motivoInput.value.trim();

    if (!motivo) {
      this.mensagemErroProjeto = 'Descreva o motivo da denúncia.';
      this.mensagemSucessoProjeto = '';
      return;
    }

    if (this.store.denunciarProjeto(projeto.id, this.usuarioLogado, motivo)) {
      this.mensagemErroProjeto = '';
      this.mensagemSucessoProjeto = 'Denúncia enviada ao síndico.';
      this.denunciaAbertaId = null;
    }
  }

  marcarDenunciaAnalisada(id: number): void {
    if (this.perfil === 'sindico') {
      this.store.marcarDenunciaAnalisada(id);
    }
  }

  decidir(projeto: ProjetoCondominio, aprovado: boolean): void {
    if (this.perfil !== 'sindico') return;
    this.store.decidirProjeto(projeto.id, aprovado);
  }

  atualizarProgresso(
    projeto: ProjetoCondominio,
    progresso: string
  ): void {
    if (this.perfil !== 'sindico') return;
    this.store.atualizarProgressoProjeto(projeto.id, Number(progresso));
  }

  selecionarAbaProjeto(
    projetoId: number,
    aba: 'resumo' | 'comprovantes'
  ): void {
    this.abasProjeto[projetoId] = aba;
  }

  abaProjeto(projetoId: number): 'resumo' | 'comprovantes' {
    return this.abasProjeto[projetoId] ?? 'resumo';
  }

  adicionarComprovantes(
    projeto: ProjetoCondominio,
    input: HTMLInputElement
  ): void {
    if (this.perfil !== 'sindico') return;

    for (const arquivo of Array.from(input.files ?? [])) {
      this.store.adicionarComprovanteProjeto(projeto.id, {
        nome: arquivo.name,
        tipo: arquivo.type || 'Tipo não identificado',
        tamanho: arquivo.size,
        url: URL.createObjectURL(arquivo),
      });
    }

    input.value = '';
  }

  removerComprovante(
    projeto: ProjetoCondominio,
    comprovante: ComprovanteProjeto
  ): void {
    if (this.perfil !== 'sindico') return;

    const url = this.store.removerComprovanteProjeto(
      projeto.id,
      comprovante.id
    );

    if (url) URL.revokeObjectURL(url);
  }

  formatarTamanhoArquivo(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  criar(
    titulo: string,
    data: string,
    horario: string,
    local: string,
    pauta: string
  ): void {
    if (this.perfil !== 'sindico') return;

    if (
      !titulo.trim() ||
      !data ||
      !horario ||
      !local.trim() ||
      !pauta.trim()
    ) {
      this.mensagemErroAssembleia = 'Preencha todos os campos para agendar a assembleia.';
      this.mensagemSucessoAssembleia = '';
      return;
    }

    if (new Date(`${data}T${horario}`).getTime() < Date.now()) {
      this.mensagemErroAssembleia = 'Escolha uma data e horário futuros.';
      this.mensagemSucessoAssembleia = '';
      return;
    }

    this.store.criarAssembleia(
      titulo.trim(),
      data,
      horario,
      local.trim(),
      pauta.trim()
    );

    this.mensagemErroAssembleia = '';
    this.mensagemSucessoAssembleia = 'Assembleia agendada com sucesso.';
  }

  marcarRealizada(assembleia: Reuniao): void {
    if (this.perfil !== 'sindico') return;
    this.store.marcarAssembleiaRealizada(assembleia);
  }

  formatarData(data: string): string {
    return new Intl.DateTimeFormat('pt-BR', {
      dateStyle: 'long',
      timeZone: 'UTC'
    }).format(new Date(`${data}T12:00:00Z`));
  }

  abrirConfirmacaoExclusao(assembleia: Reuniao): void {
    if (this.perfil !== 'sindico') return;

    this.assembleiaParaExcluir = assembleia;
  }

  cancelarExclusao(): void {
    this.assembleiaParaExcluir = null;
  }

  confirmarExclusao(): void {
    if (this.perfil !== 'sindico' || !this.assembleiaParaExcluir) {
      return;
    }

    const id = this.assembleiaParaExcluir.id;
    const excluida = this.store.excluirAssembleia(id);

    if (excluida) {
      this.mensagemSucessoAssembleia = 'Assembleia excluída com sucesso!';
      this.mensagemErroAssembleia = '';
    } else {
      this.mensagemErroAssembleia = 'Não foi possível encontrar essa assembleia.';
      this.mensagemSucessoAssembleia = '';
    }

    this.assembleiaParaExcluir = null;
  }

  testarClique(): void {
    alert('O Angular reconheceu o clique!');
  }
}