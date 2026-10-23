import { Component } from '@angular/core';

@Component({
    selector: 'app-componente-teste',
    standalone: false,
    templateUrl: './componente-teste.html',
    styleUrl: './componente-teste.scss',
})
export class ComponenteTeste {
    nome = '';
    descricao = '';
    mensagem = '';

    salvar(): void {
        if (!this.nome.trim()) return;
        this.mensagem = `Projeto "${this.nome.trim()}" validado!`
    }

    limpar() {
        this.nome = '';
        this.descricao = '';
        this.mensagem = '';
    }
}
