import { Component,inject,Input } from '@angular/core';
import { CondominioStore,Entrega } from '../condominio.store';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-portaria',
  styleUrl: './portaria.css',
  templateUrl: './portaria.html',
  imports: [FormsModule],
})
export class Portaria {

  filtroEntrega: 'todos' | 'feito' | 'nãoFeito' = 'todos';
  moradorSelecionado: string | null = null;
  private readonly store = inject(CondominioStore);
  entregas = this.store.entregas;
  @Input() perfil = '';
  @Input() usuarioLogado = '';

  entregaSelecionada: Entrega | null = null;

  telaEntrega: 'lista' | 'detalhe' | 'novo' = 'lista';
  novaDescricao = '';
  fotoPedido = '';

  get moradoresComEntrega(): string[] {
    return [...new Set(this.entregas.map(entrega => entrega.morador))]
  } 
 
 
  selecionarEntrega(entrega: Entrega) {
    this.entregaSelecionada = entrega;
    this.telaEntrega = 'detalhe';
  }

  marcarComoFeito(entrega: Entrega) {
    if (this.perfil !== 'portaria') return;

    entrega.status = 'feito';
  }

  textoStatusEntrega(entrega: Entrega) {
    if (entrega.status === 'feito') return 'Feito';

    return 'Não feito';
  }

  selecionarMorador(morador:string) {
    this.moradorSelecionado = morador;
    this.telaEntrega = 'detalhe';
  }

  get entregasDoMoradorSelecionado(): Entrega[] {
    if (!this.moradorSelecionado) return [];

    return this.entregas.filter(entrega => entrega.morador === this.moradorSelecionado);
  }
  
voltarLista() {
  this.entregaSelecionada = null;
  this.telaEntrega = 'lista';
}

get entregasFiltradas(): Entrega[] {
  const entregasBase = this.perfil === 'morador'
  ? this.entregasDoMorador()
  : this.entregas;

  if (this.filtroEntrega === 'todos') {
    return entregasBase;
  }
  return entregasBase.filter(
    entrega => entrega.status === this.filtroEntrega
  );
}

filtrarEntregas(filtro: 'todos' | 'feito' | 'nãoFeito') {
  this.filtroEntrega = filtro;
}

adicionarFoto(event: Event) {
  const input = event.target as HTMLInputElement;

  if (!input.files || !input.files[0] || !this.entregaSelecionada) {
    return;
  }

  const arquivo = input.files[0];

  if (!arquivo.type.startsWith('image/')) {
    return;
  }

  const leitor = new FileReader();

  leitor.onload = () => {
    this.entregaSelecionada!.foto = leitor.result as string;
  };

  leitor.readAsDataURL(arquivo);
}

podeEditarEntrega(): boolean {
  return this.perfil === 'portaria';
}

entregasDoMorador(): Entrega[] {
  return this.entregas.filter(
    entrega => entrega.criadoPor === this.usuarioLogado
  );
}


salvarDescricaoEstado(descricao: string) {
  if (this.perfil !== 'portaria' || !this.entregaSelecionada) return;

  this.entregaSelecionada.descricaoEstado = descricao.trim();
}

abrirNovaEntrega() {
  this.entregaSelecionada = null;
  this.telaEntrega = 'novo';
}

adicionarFotoPedido(event: Event) {
  const input = event.target as HTMLInputElement;

  if (!input.files || !input.files[0]) return;

  const arquivo = input.files[0];

  if (!arquivo.type.startsWith('image/')) return;

  const leitor = new FileReader();

  leitor.onload = () => {
    this.fotoPedido = leitor.result as string;
  };

  leitor.readAsDataURL(arquivo);
}

cadastrarEntrega() {
  if (this.perfil !== 'morador' && this.perfil !== 'sindico') return;

  if (!this.novaDescricao.trim() || !this.usuarioLogado) return;

  const entrega = this.store.criarEntrega(
    this.usuarioLogado,
    this.novaDescricao.trim(),
    '',
    this.usuarioLogado
  );

  entrega.fotoPedido = this.fotoPedido;

  this.novaDescricao = '';
  this.fotoPedido = '';

  this.telaEntrega = 'lista';
}
}