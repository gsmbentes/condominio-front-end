import { Injectable, StreamingResourceOptions } from '@angular/core';
import { Moradores } from './moradores/moradores';

export type Morador = {
  nome: string;
  bloco: string;
  apartamento: string;
  codigo: string;
};

export type Chamado = {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  gravidade: number;
  status: 'aberto' | 'andamento' | 'resolvido';
  criadoPor: string;
  excluidoPor?: string;
  perfilCriador: string;
  foto?: string;
  dataConclusao?: string;
};

export type Assembleia = {
  id: number;
  titulo: string;
  data: string;
  horario: string;
  local: string;
  pauta: string;
  status: 'agendada' | 'realizada';
}

export type Entrega = {
  id:number;
  morador: string;
  descricao: string;
  foto: string;
  fotoPedido?: string;
  descricaoEstado?: string;
  criadoPor: string;
  status: 'feito' | 'nãoFeito';
  dataConclusao?: string;
}

export type VotoProjeto = { morador: string; voto: 'favor' | 'contra' };
export type ComprovanteProjeto = {
  id: number;
  nome: string;
  tipo: string;
  tamanho: number;
  url: string;
};
export type ProjetoCondominio = {
  id: number;
  titulo: string;
  descricao: string;
  mediaPreco: number;
  enviadoPor: string;
  status: 'em_analise' | 'aprovado' | 'recusado';
  progresso: number;
  votos: VotoProjeto[];
  comprovantes: ComprovanteProjeto[];
};
export type DenunciaProjeto = {
  id: number;
  projetoId: number;
  projetoTitulo: string;
  morador: string;
  motivo: string;
  status: 'pendente' | 'analisada';
};

@Injectable({ providedIn: 'root' })
export class CondominioStore {
  readonly moradores: Morador[] = [];
  readonly chamados: Chamado[] = [
    { id: 1, titulo: 'Lâmpada quebrada no corredor', descricao: 'A lâmpada do corredor está queimada.', categoria: 'Manutenção', gravidade: 4, status: 'aberto', criadoPor: 'sindico@veritas.com', perfilCriador: 'sindico' },
    { id: 2, titulo: 'Vazamento de água', descricao: 'Há um vazamento de água próximo à garagem.', categoria: 'Manutenção', gravidade: 9, status: 'andamento', criadoPor: 'sindico@veritas.com', perfilCriador: 'sindico' },
    { id: 3, titulo: 'Portão da garagem', descricao: 'O portão precisou de manutenção.', categoria: 'Segurança', gravidade: 8, status: 'resolvido', criadoPor: 'sindico@veritas.com', perfilCriador: 'sindico' },
  ];
  readonly chamadosExcluidos: Chamado[] = [];
  readonly assembleias: Assembleia[] = [];
  readonly projetos: ProjetoCondominio[] = [];
  readonly denunciasProjetos: DenunciaProjeto[] = [];
  readonly entregas: Entrega[] = [
  {
    id: 1,
    morador: 'João Silva',
    criadoPor: 'João Silva',
    descricao: 'Encomenda da Amazon',
    foto: '',
    status: 'nãoFeito'
  },
  {
    id: 2,
    morador: 'Maria Oliveira',
    criadoPor: 'Maria Oliveira',
    descricao: 'Pacote de roupas',
    foto: '',
    status: 'feito'
  },
  {
    id: 3,
    morador: 'Carlos Santos',
    criadoPor: 'Carlos Santos',
    descricao: 'Encomenda de eletrônicos',
    foto: '',
    status: 'nãoFeito'
  }
];
  
  private proximoChamadoId = 4;
  private proximaAssembleiaId = 1;
  private proximoProjetoId = 1;
  private proximaDenunciaId = 1;
  private proximoComprovanteId = 1;
  private proximaEntregaId =  1;

  enviarProjeto(titulo: string, descricao: string, mediaPreco: number, enviadoPor: string): ProjetoCondominio {
    const projeto: ProjetoCondominio = {
      id: this.proximoProjetoId++, titulo, descricao, mediaPreco, enviadoPor,
      status: 'em_analise', progresso: 0, votos: [], comprovantes: [],
    };
    this.projetos.unshift(projeto);
    return projeto;
  }

  denunciarProjeto(projetoId: number, morador: string, motivo: string): boolean {
    const projeto = this.projetos.find((item) => item.id === projetoId);
    if (!projeto || projeto.enviadoPor === morador ||
        this.denunciasProjetos.some((item) => item.projetoId === projetoId && item.morador === morador)) return false;
    this.denunciasProjetos.unshift({
      id: this.proximaDenunciaId++, projetoId, projetoTitulo: projeto.titulo,
      morador, motivo, status: 'pendente',
    });
    return true;
  }

  marcarDenunciaAnalisada(id: number): void {
    const denuncia = this.denunciasProjetos.find((item) => item.id === id);
    if (denuncia) denuncia.status = 'analisada';
  }

  votarProjeto(id: number, morador: string, voto: 'favor' | 'contra'): boolean {
    const projeto = this.projetos.find((item) => item.id === id);
    if (!projeto || projeto.status !== 'em_analise' || projeto.enviadoPor === morador ||
        projeto.votos.some((item) => item.morador === morador)) return false;
    projeto.votos.push({ morador, voto });
    return true;
  }

  decidirProjeto(id: number, aprovado: boolean): void {
    const projeto = this.projetos.find((item) => item.id === id);
    if (!projeto || projeto.status !== 'em_analise') return;
    projeto.status = aprovado ? 'aprovado' : 'recusado';
  }

  atualizarProgressoProjeto(id: number, progresso: number): void {
    const projeto = this.projetos.find((item) => item.id === id && item.status === 'aprovado');
    if (projeto) projeto.progresso = Math.max(0, Math.min(100, Math.round(progresso)));
  }

  adicionarComprovanteProjeto(projetoId: number, comprovante: Omit<ComprovanteProjeto, 'id'>): void {
    const projeto = this.projetos.find((item) => item.id === projetoId && item.status === 'aprovado');
    if (!projeto) return;
    projeto.comprovantes.push({ id: this.proximoComprovanteId++, ...comprovante });
  }

  removerComprovanteProjeto(projetoId: number, comprovanteId: number): string | null {
    const projeto = this.projetos.find((item) => item.id === projetoId && item.status === 'aprovado');
    const indice = projeto?.comprovantes.findIndex((item) => item.id === comprovanteId) ?? -1;
    if (!projeto || indice < 0) return null;
    const [comprovante] = projeto.comprovantes.splice(indice, 1);
    return comprovante.url;
  }

  criarAssembleia(titulo: string, data: string, horario: string, local: string, pauta: string): Assembleia {
    const assembleia: Assembleia = {
      id: this.proximaAssembleiaId++, titulo, data, horario, local, pauta, status: 'agendada',
    };
    this.assembleias.unshift(assembleia);
    return assembleia;
  }

  marcarAssembleiaRealizada(assembleia: Assembleia): void {
    assembleia.status = 'realizada';
  }
 
  excluirAssembleia(id: number): boolean {
  const indice = this.assembleias.findIndex(
    assembleia => assembleia.id === id
  );

  if (indice === -1) return false;

  this.assembleias.splice(indice, 1);

  return true;
}

  cadastrarMorador(bloco: string, apartamento: string): Morador {
    const blocoNormalizado = bloco.trim().toUpperCase();
    const apartamentoNormalizado = apartamento.trim();

    const apartamentoJaCadastrado = this.moradores.some((morador) => 
    morador.bloco.trim().toUpperCase() === blocoNormalizado &&
    morador.apartamento.trim() === apartamentoNormalizado,
  );

  if (apartamentoJaCadastrado) {
    throw new Error('Já existe um morador neste bloco e apartamento')
  }

  const codigo = `${blocoNormalizado}-${apartamentoNormalizado}`;

  const morador: Morador = {
    nome: 'Cadastro pendente',
    bloco: blocoNormalizado,
    apartamento: apartamentoNormalizado,
    codigo
  };

  this.moradores.push(morador);
  return morador;

  }
  

  codigoExiste(codigo: string): boolean {
  const codigoNormalizado = codigo.trim().toUpperCase();

  return this.moradores.some(
    (morador) => morador.codigo.trim().toUpperCase() === codigoNormalizado
  );
  }

  removerMorador(morador: Morador): boolean {
    const indice = this.moradores.indexOf(morador);
    if (indice === -1) return false;

    this.moradores.splice(indice, 1);
    return true;
  }

  criarChamado(titulo: string, descricao: string, categoria: string, gravidade: number, criadoPor: string, perfilCriador: string, foto = ''): void {
    this.chamados.push({ id: this.proximoChamadoId++, titulo, descricao, categoria, gravidade, status: 'aberto', criadoPor, perfilCriador, foto });
  }

criarEntrega(morador: string, descricao: string, foto: string,criadoPor: string): Entrega {
  const entrega: Entrega = {
    id: this.proximaEntregaId++,
    morador,
    descricao,
    foto,
    criadoPor,
    status: 'nãoFeito'
  };

  this.entregas.unshift(entrega);

  return entrega;
}

atualizarStatusEntrega(id:number,status: Entrega['status']): void {
  const entrega = this.entregas.find(item => item.id === id);

  if (entrega) {
    entrega.status = status;
  }
}

removerChamadosExpirados(prazoDias = 30): void {
  const limite = prazoDias * 24 * 60 * 60 * 1000;
  const agora = Date.now();
  for (let indice = this.chamados.length - 1; indice >= 0; indice--) {
    const chamado = this.chamados[indice];
    if (chamado?.status !== 'resolvido' || !chamado.dataConclusao) continue;
    const concluidoEm = new Date(chamado.dataConclusao).getTime();
    if (Number.isFinite(concluidoEm) && agora - concluidoEm >= limite) this.chamados.splice(indice, 1);
  }
}

removerEntregasExpiradas(prazoDias = 30): void {
  const limite = prazoDias * 24 * 60 * 60 * 1000;
  const agora = Date.now();
  for (let indice = this.entregas.length - 1; indice >= 0; indice--) {
    const entrega = this.entregas[indice];
    if (entrega?.status !== 'feito' || !entrega.dataConclusao) continue;
    const concluidoEm = new Date(entrega.dataConclusao).getTime();
    if (Number.isFinite(concluidoEm) && agora - concluidoEm >= limite) this.entregas.splice(indice, 1);
  }
}
}
